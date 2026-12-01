import { ImageResponse } from "next/og";

export const alt = "NumeroSemanas - Semana del año";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = {
  params: Promise<{ n: string }>;
};

export default async function WeekOGImage({ params }: Props) {
  const { n } = await params;
  const weekNum = parseInt(n, 10);

  // Validate week number (1-53)
  const displayWeek = weekNum >= 1 && weekNum <= 53 ? weekNum : 1;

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
            Semana {displayWeek}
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
