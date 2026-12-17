import type { Metadata } from "next";
import { TradePage } from "@/components/TradePage";
import * as content from "@/content/plumbers";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: content.meta.title,
  description: content.meta.description,
  path: content.path,
});

/** The words are in content/plumbers.ts. The layout, shared by every trade page, is components/TradePage.tsx. */
export default function PlumbingPage() {
  return <TradePage content={content} />;
}
