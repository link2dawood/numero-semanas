import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import WeeksYearContent, {
  getMadridToday,
  weekYearMetadata,
} from "@/components/pages/WeeksYearContent";

type YearPageProps = { params: Promise<{ year: string }> };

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
}: YearPageProps): Promise<Metadata> {
  const { year: yearText } = await params;
  const year = Number(yearText);
  if (!Number.isInteger(year) || year < 2020 || year > 2035) return {};
  return weekYearMetadata(year);
}

export default async function WeeksYearPage({ params }: YearPageProps) {
  const { year: yearText } = await params;
  const year = Number(yearText);
  if (!Number.isInteger(year) || year < 2020 || year > 2035) notFound();
  if (year === 2026) permanentRedirect("/semanas-2026");
  return <WeeksYearContent year={year} today={getMadridToday()} />;
}
