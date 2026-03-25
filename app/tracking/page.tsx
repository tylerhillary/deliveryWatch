import { TrackingWorkspace } from "@/components/tracking/tracking-workspace";

interface TrackingPageProps {
  searchParams: Promise<{
    waybill?: string | string[];
  }>;
}

function normalizeSearchValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0]?.trim() ?? "";
  }

  return value?.trim() ?? "";
}

export default async function TrackingPage({
  searchParams,
}: TrackingPageProps) {
  const params = await searchParams;
  const lookup = normalizeSearchValue(params.waybill);

  return <TrackingWorkspace lookup={lookup} />;
}
