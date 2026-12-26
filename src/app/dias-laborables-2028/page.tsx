import WorkingDaysYearContent, { workingDaysMetadata } from "@/components/pages/WorkingDaysYearContent";

export const metadata = workingDaysMetadata(2028);

export default function Page() {
  return <WorkingDaysYearContent year={2028} />;
}
