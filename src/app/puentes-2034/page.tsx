import BridgeDaysYearContent, { bridgeDaysMetadata } from "@/components/pages/BridgeDaysYearContent";

export const metadata = bridgeDaysMetadata(2034);

export default function Page() {
  return <BridgeDaysYearContent year={2034} />;
}
