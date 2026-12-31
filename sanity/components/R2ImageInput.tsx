import { useCallback, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { set, unset, useClient, type StringInputProps } from "sanity";
import { Button, Card, Flex, Spinner, Stack, Text } from "@sanity/ui";
import { ImageIcon, TrashIcon, UploadIcon } from "lucide-react";

export interface ImageSpec {
  /** Recommended size in pixels. Wider uploads are scaled down to this width. */
  width: number;
  height: number;
  /** How the site fits the image in its frame, so the preview matches */
  fit: "cover" | "contain";
  folder: string;
  hint?: string;
}

const ACCEPT = "image/jpeg,image/png,image/webp,image/avif";
const MAX_MB = 10;

// /studio shares the site's origin. The standalone Studio (npm run sanity, port 3333) does not.
const uploadApi = () =>
  (window.location.port === "3333"
    ? process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
    : "") + "/api/upload-r2";

const fileSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

function sizeAdvice(image: { width: number; height: number }, spec: ImageSpec) {
  const x = image.width / spec.width;
  const y = image.height / spec.height;
  if ((spec.fit === "cover" ? Math.min(x, y) : Math.max(x, y)) < 0.6) {
    return `Smaller than recommended, so it may look blurry. Use ${spec.width} × ${spec.height} px or larger.`;
  }
  if (spec.fit === "cover" && Math.abs(x / y - 1) > 0.1) {
    return "The shape is different from the frame, so the site trims the edges as shown.";
  }
  return null;
}

export function imageInput(spec: ImageSpec) {
  return function R2ImageInput({ value, onChange, readOnly, elementProps }: StringInputProps) {
    const { token } = useClient({ apiVersion: "2024-01-01" }).config();
    const fileInput = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [dragOver, setDragOver] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [saved, setSaved] = useState<string | null>(null);
    const [loaded, setLoaded] = useState<{ src: string; width: number; height: number } | null>(null);

    const upload = useCallback(
      async (file: File) => {
        setError(null);
        setSaved(null);
        if (!ACCEPT.split(",").includes(file.type)) {
          setError("This file type does not work. Use a JPG, PNG, WebP or AVIF image.");
          return;
        }
        if (file.size > MAX_MB * 1024 * 1024) {
          setError(`This image is ${fileSize(file.size)}. The limit is ${MAX_MB} MB.`);
          return;
        }

        setUploading(true);
        try {
          const body = new FormData();
          body.append("file", file);
          body.append("folder", spec.folder);
          body.append("width", String(spec.width));
          const res = await fetch(uploadApi(), {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
            body,
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.error || `Upload failed (${res.status})`);
          onChange(set(data.url));
          setSaved(`Converted to WebP: ${fileSize(file.size)} → ${fileSize(data.bytes)}`);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Upload failed");
        } finally {
          setUploading(false);
        }
      },
      [onChange, token],
    );

    const locked = readOnly || uploading;
    const size = loaded && loaded.src === value ? loaded : null;
    const advice = size && sizeAdvice(size, spec);

    return (
      <Stack gap={3}>
        <Card
          border
          radius={3}
          overflow="hidden"
          tone={dragOver ? "primary" : "transparent"}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: spec.width <= 400 ? 200 : 480,
            aspectRatio: `${spec.width} / ${spec.height}`,
            maxHeight: 400,
            borderStyle: value ? "solid" : "dashed",
          }}
          onDragOver={(e: DragEvent) => {
            e.preventDefault();
            if (!locked) setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e: DragEvent) => {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer.files[0];
            if (file && !locked) upload(file);
          }}
        >
          {value && (
            <img
              src={value}
              alt="Current image"
              onLoad={(e) =>
                setLoaded({
                  src: value,
                  width: e.currentTarget.naturalWidth,
                  height: e.currentTarget.naturalHeight,
                })
              }
              onError={() => setError("This image could not be loaded. Upload it again.")}
              style={{ display: "block", width: "100%", height: "100%", objectFit: spec.fit, background: "#fff" }}
            />
          )}
          {(!value || uploading) && (
            <Flex
              direction="column"
              align="center"
              justify="center"
              gap={3}
              padding={3}
              style={{
                position: "absolute",
                inset: 0,
                textAlign: "center",
                background: value ? "var(--card-bg-color)" : undefined,
              }}
            >
              {uploading ? <Spinner /> : <ImageIcon size={28} strokeWidth={1.5} aria-hidden />}
              <Text size={1} weight="medium">
                {uploading ? "Converting and uploading…" : "Drop an image here"}
              </Text>
              {!uploading && (
                <Text size={1} muted>
                  {spec.width} × {spec.height} px
                </Text>
              )}
            </Flex>
          )}
        </Card>

        <Flex gap={2}>
          <Button
            id={elementProps.id}
            ref={elementProps.ref}
            onFocus={elementProps.onFocus}
            onBlur={elementProps.onBlur}
            aria-describedby={elementProps["aria-describedby"]}
            icon={UploadIcon}
            text={value ? "Replace image" : "Choose image"}
            mode={value ? "ghost" : "default"}
            disabled={locked}
            onClick={() => fileInput.current?.click()}
          />
          {value && (
            // The file stays in R2: the published page may still show it until this change is published.
            <Button
              icon={TrashIcon}
              text="Remove"
              tone="critical"
              mode="bleed"
              disabled={locked}
              onClick={() => {
                setError(null);
                setSaved(null);
                onChange(unset());
              }}
            />
          )}
          <input
            ref={fileInput}
            type="file"
            accept={ACCEPT}
            hidden
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) upload(file);
            }}
          />
        </Flex>

        <Stack gap={2}>
          <Text size={1} muted>
            Best size: {spec.width} × {spec.height} px. JPG, PNG, WebP or AVIF up to {MAX_MB} MB,
            converted to WebP for you.
          </Text>
          {spec.hint && (
            <Text size={1} muted>
              {spec.hint}
            </Text>
          )}
          {size && (
            <Text size={1} muted>
              This image: {size.width} × {size.height} px{saved && `. ${saved}`}
            </Text>
          )}
        </Stack>

        {(error || advice) && (
          <Card padding={3} radius={2} tone={error ? "critical" : "caution"} role={error ? "alert" : "status"}>
            <Text size={1}>{error || advice}</Text>
          </Card>
        )}
      </Stack>
    );
  };
}
