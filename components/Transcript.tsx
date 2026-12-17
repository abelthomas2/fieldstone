import type { Line } from "@/content/types";

/** A short stretch of a call, set like a script. A call is not a chat, so there are no bubbles. */
export function Transcript({ lines }: { lines: Line[] }) {
  return (
    <ol className="transcript">
      {lines.map((line, i) => (
        <li key={i} className={`transcript__line transcript__line--${line.who.toLowerCase()}`}>
          <span className="transcript__who">{line.who}</span>
          <span className="transcript__says">{line.says}</span>
        </li>
      ))}
    </ol>
  );
}
