import BridgeDaysYearContent, { bridgeDaysMetadata } from "@/components/pages/BridgeDaysYearContent";

export const metadata = bridgeDaysMetadata(2027);

export default function Page() {
  return <BridgeDaysYearContent year={2027} />;
}
