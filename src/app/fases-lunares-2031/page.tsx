import MoonYearContent, { moonMetadata } from "@/components/pages/MoonYearContent";

export const metadata = moonMetadata(2031);

export default function Page() {
  return <MoonYearContent year={2031} />;
}
