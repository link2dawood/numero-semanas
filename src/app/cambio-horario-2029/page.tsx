import ClockChangeYearContent, { clockChangeMetadata } from "@/components/pages/ClockChangeYearContent";

export const metadata = clockChangeMetadata(2029);

export default function Page() {
  return <ClockChangeYearContent year={2029} />;
}
