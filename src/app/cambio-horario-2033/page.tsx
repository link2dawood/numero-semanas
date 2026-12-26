import ClockChangeYearContent, { clockChangeMetadata } from "@/components/pages/ClockChangeYearContent";

export const metadata = clockChangeMetadata(2033);

export default function Page() {
  return <ClockChangeYearContent year={2033} />;
}
