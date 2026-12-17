import type { Versus as VersusData } from "@/content/types";

/** Two honest lists side by side: when the other choice fits, and when ours does. */
export function Versus({ sides }: { sides: VersusData[] }) {
  return (
    <div className="versus">
      {sides.map((side, i) => (
        <div key={side.title} className={i === sides.length - 1 ? "versus__side versus__side--ours" : "versus__side"}>
          <h3>{side.title}</h3>
          <ul>
            {side.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
