import { CmsImage } from "@/components/CmsImage";
import { R2_URL } from "@/lib/r2-image";
import { cn } from "@/lib/utils";

const avatars = [
  { src: `${R2_URL}/people/avatar-4-1798735626118_512.webp`, alt: "Team member" },
  { src: `${R2_URL}/people/avatar-5-1798735626118_512.webp`, alt: "Team member" },
  { src: `${R2_URL}/people/avatar-6-1798735626118_640.webp`, alt: "Team member" },
  { src: `${R2_URL}/people/avatar-7-1798735626118_512.webp`, alt: "Team member" },
];

export function AvatarStack({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex -space-x-2", className)}>
      {avatars.map((avatar, i) => (
        <CmsImage
          key={i}
          src={avatar.src}
          alt={avatar.alt}
          width={size}
          height={size}
          className="rounded-full border-2 border-white object-cover"
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  );
}
