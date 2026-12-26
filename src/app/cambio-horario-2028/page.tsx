import ClockChangeYearContent, { clockChangeMetadata } from "@/components/pages/ClockChangeYearContent";

export const metadata = clockChangeMetadata(2028);

export default function Page() {
  return <ClockChangeYearContent year={2028} />;
}
