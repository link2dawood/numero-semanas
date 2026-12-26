import MoonYearContent, { moonMetadata } from "@/components/pages/MoonYearContent";

export const metadata = moonMetadata(2032);

export default function Page() {
  return <MoonYearContent year={2032} />;
}
