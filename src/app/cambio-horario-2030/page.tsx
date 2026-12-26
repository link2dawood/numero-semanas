import ClockChangeYearContent, { clockChangeMetadata } from "@/components/pages/ClockChangeYearContent";

export const metadata = clockChangeMetadata(2030);

export default function Page() {
  return <ClockChangeYearContent year={2030} />;
}
