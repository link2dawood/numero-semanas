import { ImageResponse } from "next/og";
import { isoWeek } from "@/lib/weeks";

// Dynamic - regenerates to show current week
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const alt = "NumeroSemanas: número de semana ISO actual";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  // Get current ISO week number
  const now = new Date();
  const { week } = isoWeek(now);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#F7F4E9", // cream
          fontFamily: "serif",
        }}
      >
        {/* Main week display */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
          }}
        >
          <span
            style={{
              fontSize: 180,
              fontWeight: 700,
              color: "#354628", // forest
              letterSpacing: "-4px",
              lineHeight: 1,
            }}
          >
            Semana {week}
          </span>
        </div>

        {/* Footer branding */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#667A4A", // olive
            fontSize: 32,
          }}
        >
          <span>numerosemanas.es</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
