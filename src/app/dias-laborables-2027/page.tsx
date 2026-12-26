import WorkingDaysYearContent, { workingDaysMetadata } from "@/components/pages/WorkingDaysYearContent";

export const metadata = workingDaysMetadata(2027);

export default function Page() {
  return <WorkingDaysYearContent year={2027} />;
}
