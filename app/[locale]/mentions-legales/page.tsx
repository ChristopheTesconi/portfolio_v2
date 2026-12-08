import LegalNotice from "@/components/sections/LegalNotice/LegalNotice";
import { legalMetadata } from "@/lib/legalMetadata";

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return legalMetadata(params, "fr");
}

export default function MentionsLegalesPage() {
  return <LegalNotice />;
}
