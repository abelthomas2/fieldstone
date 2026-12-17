import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: privacy.title, description: privacy.description, path: privacy.path });

export default function PrivacyPage() {
  return <LegalPage doc={privacy} related={{ href: "/terms", label: "terms of service" }} />;
}
