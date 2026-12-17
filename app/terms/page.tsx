import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: terms.title, description: terms.description, path: terms.path });

export default function TermsPage() {
  return <LegalPage doc={terms} related={{ href: "/privacy", label: "privacy policy" }} />;
}
