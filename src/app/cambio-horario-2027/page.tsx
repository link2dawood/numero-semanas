import ClockChangeYearContent, { clockChangeMetadata } from "@/components/pages/ClockChangeYearContent";

export const metadata = clockChangeMetadata(2027);

export default function Page() {
  return <ClockChangeYearContent year={2027} />;
}
