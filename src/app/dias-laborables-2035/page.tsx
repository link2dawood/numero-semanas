import WorkingDaysYearContent, { workingDaysMetadata } from "@/components/pages/WorkingDaysYearContent";

export const metadata = workingDaysMetadata(2035);

export default function Page() {
  return <WorkingDaysYearContent year={2035} />;
}
