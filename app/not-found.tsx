import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container notfound">
        <h1>That page isn’t here.</h1>
        <p className="lead">The link may be old, or the address may have a typo in it.</p>
        <Link className="button button--primary" href="/">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
