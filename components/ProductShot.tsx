import { Mark } from "./Logo";
import type { CallRecord } from "@/content/types";

/** Bar heights for the recording, in pixels. Fixed, so the picture is the same on every visit. */
const wave = [5, 9, 14, 8, 17, 12, 6, 13, 19, 11, 7, 15, 10, 5, 12, 18, 9, 14, 6, 11, 16, 8, 13, 5, 10, 15, 9, 6, 12, 7, 4, 9, 13, 6, 10, 5];
const played = 13;

type ProductShotProps = {
  /** Newest first. The first call is shown open, the rest as rows under it. */
  calls: CallRecord[];
  /** What the picture shows, for people who can’t see it. */
  label: string;
  caption: string;
};

/**
 * The picture in the hero: the call log with one call open, and the text it sent.
 * It is drawn in the site’s own code from the sample calls in the content files.
 * When the service is live, real screenshots can take its place in the same spot.
 */
export function ProductShot({ calls, label, caption }: ProductShotProps) {
  const [open, ...rest] = calls;
  const count = (level: CallRecord["level"]) => calls.filter((call) => call.level === level).length;

  return (
    <figure className="shot">
      <div className="shot__stage" role="img" aria-label={label}>
        <div className="shot__window" aria-hidden="true">
          <div className="shot__bar">
            <Mark className="shot__mark" reversed />
            <span className="shot__app">Calls</span>
            <span className="shot__range">Today</span>
          </div>
          <div className="shot__tabs">
            <span className="shot__tab shot__tab--on">
              All <b>{calls.length}</b>
            </span>
            <span className="shot__tab">
              Emergencies <b>{count("emergency")}</b>
            </span>
            <span className="shot__tab">
              Urgent <b>{count("urgent")}</b>
            </span>
          </div>

          <div className="shot__call shot__call--open">
            <div className="shot__head">
              <span className={`tag tag--${open.level}`}>{open.levelLabel}</span>
              <span className="shot__time">{open.time}</span>
            </div>
            <p className="shot__title">{open.title}</p>
            <p className="shot__who">
              {open.caller} · {open.phone}
            </p>
            <div className="shot__player">
              <span className="shot__play" />
              <span className="shot__wave">
                {wave.map((height, index) => (
                  <i key={index} className={index < played ? "is-played" : undefined} style={{ height: `${height}px` }} />
                ))}
              </span>
              <span className="shot__dur">{open.duration}</span>
            </div>
            {open.lines ? (
              <div className="shot__lines">
                {open.lines.slice(0, 2).map((line) => (
                  <p key={line.says}>
                    <b>{line.who}</b>
                    <span>{line.says}</span>
                  </p>
                ))}
              </div>
            ) : null}
            <p className="shot__outcome">{open.outcome}</p>
          </div>

          {rest.map((call) => (
            <div key={call.title} className="shot__call">
              <div className="shot__head">
                <span className={`tag tag--${call.level}`}>{call.levelLabel}</span>
                <span className="shot__time">{call.time}</span>
              </div>
              <p className="shot__title">{call.title}</p>
              <p className="shot__who">
                {call.caller} · {call.short}
              </p>
            </div>
          ))}
        </div>

        <div className="shot__text" aria-hidden="true">
          <p className="shot__text-top">
            <span className="shot__text-icon" />
            Text message
            <span className="shot__text-when">now</span>
          </p>
          <p className="shot__text-from">Fieldstone</p>
          <p className="shot__text-body">
            {open.levelLabel}: {open.title}. {open.caller}, {open.address}. {open.outcome}.
          </p>
        </div>
      </div>
      <figcaption className="shot__caption">{caption}</figcaption>
    </figure>
  );
}
