import { ImageResponse } from "next/og";

export const alt = "NumeroSemanas - Semana del año";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = {
  params: Promise<{ n: string; year: string }>;
};

export default async function WeekYearOGImage({ params }: Props) {
  const { n, year } = await params;
  const weekNum = parseInt(n, 10);
  const yearNum = parseInt(year, 10);

  // Validate week number (1-53)
  const displayWeek = weekNum >= 1 && weekNum <= 53 ? weekNum : 1;
  const displayYear = yearNum >= 2000 && yearNum <= 2100 ? yearNum : new Date().getFullYear();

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
            gap: 16,
          }}
        >
          <span
            style={{
              fontSize: 160,
              fontWeight: 700,
              color: "#354628", // forest
              letterSpacing: "-4px",
              lineHeight: 1,
            }}
          >
            Semana {displayWeek}
          </span>
          <span
            style={{
              fontSize: 64,
              fontWeight: 400,
              color: "#667A4A", // olive
              letterSpacing: "2px",
            }}
          >
            {displayYear}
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
            color: "#A9B58E", // sage
            fontSize: 28,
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
