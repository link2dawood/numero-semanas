import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { isoWeek } from "@/lib/weeks";

export const runtime = "edge";

const size = { width: 1200, height: 630 };

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  // Get week from query param, or calculate current week
  const weekParam = searchParams.get("week");
  const yearParam = searchParams.get("year");

  let week: number;
  let year: number | null = null;

  if (weekParam) {
    week = parseInt(weekParam, 10);
    if (yearParam) {
      year = parseInt(yearParam, 10);
    }
  } else {
    // Current week
    const now = new Date();
    const result = isoWeek(now);
    week = result.week;
  }

  // Validate
  if (week < 1 || week > 53) week = 1;
  if (year !== null && (year < 2000 || year > 2100)) year = null;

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
          background: "#F7F4E9",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: year ? 16 : 0,
          }}
        >
          <span
            style={{
              fontSize: year ? 160 : 180,
              fontWeight: 700,
              color: "#354628",
              letterSpacing: "-4px",
              lineHeight: 1,
            }}
          >
            Semana {week}
          </span>
          {year && (
            <span
              style={{
                fontSize: 64,
                fontWeight: 400,
                color: "#667A4A",
                letterSpacing: "2px",
              }}
            >
              {year}
            </span>
          )}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            alignItems: "center",
            color: "#667A4A",
            fontSize: 32,
          }}
        >
          <span>numerosemanas.es</span>
        </div>
      </div>
    ),
    {
      ...size,
      headers: {
        // Cache for 1 week, but allow revalidation
        "Cache-Control": "public, max-age=604800, stale-while-revalidate=86400",
        "X-Robots-Tag": "noindex",
      },
    },
  );
}
