import ClockChangeYearContent, { clockChangeMetadata } from "@/components/pages/ClockChangeYearContent";

export const metadata = clockChangeMetadata(2034);

export default function Page() {
  return <ClockChangeYearContent year={2034} />;
}
