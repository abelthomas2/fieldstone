import type { Metadata } from "next";
import { TradePage } from "@/components/TradePage";
import * as content from "@/content/hvac";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: content.meta.title,
  description: content.meta.description,
  path: content.path,
});

/** The words are in content/hvac.ts. The layout, shared by every trade page, is components/TradePage.tsx. */
export default function HvacPage() {
  return <TradePage content={content} />;
}
