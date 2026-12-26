import BridgeDaysYearContent, { bridgeDaysMetadata } from "@/components/pages/BridgeDaysYearContent";

export const metadata = bridgeDaysMetadata(2035);

export default function Page() {
  return <BridgeDaysYearContent year={2035} />;
}
