/** A worked example with the reader's own kind of numbers. Always labelled as an example. */
export function Example({ label, body }: { label: string; body: string }) {
  return (
    <aside className="example">
      <p className="example__label">{label}</p>
      <p>{body}</p>
    </aside>
  );
}
