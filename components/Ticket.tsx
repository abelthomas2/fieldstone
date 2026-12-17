import type { Ticket as TicketData } from "@/content/types";

type TicketProps = {
  ticket: TicketData;
  /** Use "h3" where the ticket sits under a section heading, "p" where it is only an illustration. */
  titleAs?: "h3" | "p";
  className?: string;
};

/**
 * The job ticket: what lands on the owner's phone after a call.
 * It is the one object every page shows, so it has a single design.
 */
export function Ticket({ ticket, titleAs: Title = "p", className = "" }: TicketProps) {
  return (
    <article className={`ticket ticket--${ticket.level} ${className}`.trim()}>
      <header className="ticket__head">
        <span className={`tag tag--${ticket.level}`}>{ticket.levelLabel}</span>
        <time className="ticket__time">{ticket.time}</time>
      </header>
      <Title className="ticket__title">{ticket.title}</Title>
      <dl className="ticket__fields">
        <div>
          <dt>Caller</dt>
          <dd>
            {ticket.caller}
            <span className="ticket__phone">{ticket.phone}</span>
          </dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>{ticket.address}</dd>
        </div>
        <div>
          <dt>Problem</dt>
          <dd>{ticket.notes}</dd>
        </div>
      </dl>
      <p className="ticket__outcome">{ticket.outcome}</p>
    </article>
  );
}
