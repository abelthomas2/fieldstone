"use client";

import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";
import { pagesWithSections } from "@/content/site";

type SectionLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  /** The id of the section, without the "#": "how-it-works", "pricing" or "faq". */
  section: string;
};

/**
 * A link to a section that the homepage and every trade page carry.
 * On one of those pages it scrolls to the section. From any other page
 * (About, Contact, Privacy, Terms) it goes to that section of the homepage.
 */
export function SectionLink({ section, children, ...rest }: SectionLinkProps) {
  const pathname = usePathname();
  const href = pagesWithSections.includes(pathname) ? `#${section}` : `/#${section}`;
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
