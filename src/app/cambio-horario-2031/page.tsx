import ClockChangeYearContent, { clockChangeMetadata } from "@/components/pages/ClockChangeYearContent";

export const metadata = clockChangeMetadata(2031);

export default function Page() {
  return <ClockChangeYearContent year={2031} />;
}
