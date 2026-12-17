import { Ticket } from "./Ticket";
import type { Ticket as TicketData } from "@/content/types";

/**
 * Example tickets laid like stones in a wall, with a plain course above and below.
 * This is the picture in the hero: it shows the thing the customer actually receives.
 */
export function Wall({ tickets, caption }: { tickets: TicketData[]; caption: string }) {
  return (
    <figure className="wall">
      <div className="wall__course" aria-hidden="true">
        <span />
        <span />
      </div>
      {tickets.map((ticket) => (
        <Ticket key={ticket.title} ticket={ticket} />
      ))}
      <div className="wall__course wall__course--reverse" aria-hidden="true">
        <span />
        <span />
      </div>
      <figcaption className="wall__caption">{caption}</figcaption>
    </figure>
  );
}
