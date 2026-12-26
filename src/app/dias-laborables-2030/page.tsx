import WorkingDaysYearContent, { workingDaysMetadata } from "@/components/pages/WorkingDaysYearContent";

export const metadata = workingDaysMetadata(2030);

export default function Page() {
  return <WorkingDaysYearContent year={2030} />;
}
