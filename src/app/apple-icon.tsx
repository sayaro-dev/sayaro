import { ImageResponse } from "next/og";
import { MARK } from "@/components/Logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0C4047",
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="126" height="126">
          {MARK.map((d) => (
            <path key={d} fill="#D9AE72" d={d} />
          ))}
        </svg>
      </div>
    ),
    { ...size }
  );
}
