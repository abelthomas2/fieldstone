import Link from "next/link";
import type { ReactNode } from "react";

type PageHeadProps = {
  /** The page's name in the breadcrumb, after "Home". */
  crumb: string;
  heading: string;
  lead?: string;
  children?: ReactNode;
};

/** The top of a plain page (About, Contact, Privacy, Terms): breadcrumb, heading and one lead paragraph. */
export function PageHead({ crumb, heading, lead, children }: PageHeadProps) {
  return (
    <section className="pagehead" aria-labelledby="page-heading">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <h1 id="page-heading">{heading}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
