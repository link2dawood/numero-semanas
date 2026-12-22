import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CalendarYearContent, {
  calendarYearMetadata,
} from "@/components/pages/CalendarYearContent";
import { getMadridToday } from "@/components/pages/WeeksYearContent";
import { dateToIso } from "@/lib/weeks";

type CalendarPageProps = { params: Promise<{ year: string }> };

export const revalidate = 3600;
// Allow dynamic rendering of historical years (they're noindexed but still accessible)
export const dynamicParams = true;

// Static generation range - aligned with sitemap.xml (2025 to current+2)
const STATIC_FIRST_YEAR = 2025;
const STATIC_LAST_YEAR = Math.min(new Date().getFullYear() + 2, 2035);

// Only pre-render indexable years; historical years render dynamically with noindex
export function generateStaticParams() {
  return Array.from(
    { length: STATIC_LAST_YEAR - STATIC_FIRST_YEAR + 1 },
    (_, index) => ({ year: String(STATIC_FIRST_YEAR + index) })
  );
}

export async function generateMetadata({
  params,
}: CalendarPageProps): Promise<Metadata> {
  const { year: yearText } = await params;
  const year = Number(yearText);
  if (!Number.isInteger(year) || year < 2020 || year > 2035) return {};
  return calendarYearMetadata(year);
}

export default async function CalendarByYearPage({
  params,
}: CalendarPageProps) {
  const { year: yearText } = await params;
  const year = Number(yearText);
  if (!Number.isInteger(year) || year < 2020 || year > 2035) notFound();
  if (year === 2027) permanentRedirect("/calendario-2027");
  return (
    <CalendarYearContent
      year={year}
      today={dateToIso(getMadridToday())}
    />
  );
}
