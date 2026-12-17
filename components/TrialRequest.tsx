"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, MouseEvent as ReactMouseEvent } from "react";
import { formatPhone, plan, site, termsSentence, tradeOptions } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The trial request form. One copy sits in the page layout, and every
 * "Start free trial" button (anything marked data-trial-open) opens it.
 * Each request is posted as JSON to site.trialFormEndpoint.
 */
export function TrialRequest() {
  const dialog = useRef<HTMLDialogElement>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const doneButton = useRef<HTMLButtonElement>(null);
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const [trade, setTrade] = useState("");

  useEffect(() => {
    function open() {
      // A page written for one trade says so, and the form starts on that trade.
      const preset = document.querySelector<HTMLElement>("[data-trial-trade]")?.dataset.trialTrade;
      setTrade((current) => current || (preset && tradeOptions.includes(preset) ? preset : ""));
      dialog.current?.showModal();
      firstField.current?.focus();
    }

    function trigger(target: EventTarget | null) {
      return target instanceof Element ? target.closest("[data-trial-open]") : null;
    }

    function onClick(event: MouseEvent) {
      if (!trigger(event.target)) return;
      event.preventDefault();
      open();
    }

    // The buttons are links underneath, so Space needs wiring up; Enter already clicks.
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== " " || !trigger(event.target)) return;
      event.preventDefault();
      open();
    }

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (status === "sent") doneButton.current?.focus();
  }, [status]);

  function close() {
    dialog.current?.close();
  }

  /** Closing after a request went through leaves a clean form for the next one. */
  function handleClose() {
    if (status === "sent" || status === "error") {
      setStatus("idle");
      setTrade("");
    }
  }

  /** A click on the dimmed page behind the form closes it. */
  function handleBackdrop(event: ReactMouseEvent<HTMLDialogElement>) {
    if (event.target === dialog.current) close();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const name = (fields.name ?? "").trim();

    // The "website" box is hidden from people. If it is filled in, a script did it.
    if (fields.website) {
      setFirstName("");
      setStatus("sent");
      return;
    }

    setStatus("sending");

    // Formspree reads "subject" as the notification's subject line and "email" as its reply-to address.
    const destination = site.trialFormEndpoint;
    const request = {
      subject: `Trial request: ${fields.business} (${fields.trade})`,
      name,
      business: fields.business,
      trade: fields.trade,
      phone: fields.phone,
      email: fields.email,
      page: window.location.pathname,
      requestedAt: new Date().toISOString(),
    };

    // A service that never answers must not leave the visitor waiting: give up after 15 seconds.
    const limit = new AbortController();
    const timer = window.setTimeout(() => limit.abort(), 15000);
    try {
      if (!destination) {
        throw new Error("No form address is set (trialFormEndpoint in content/site.ts), so this request had nowhere to go.");
      }
      const response = await fetch(destination, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(request),
        signal: limit.signal,
      });
      // Some services answer 200 even when they refuse a request, and say so in the body.
      const answer: unknown = await response.json().catch(() => null);
      const refused =
        typeof answer === "object" && answer !== null && "success" in answer && String((answer as { success: unknown }).success) === "false";
      if (!response.ok || refused) throw new Error(`The form service did not accept the request (${response.status}).`);
      setFirstName(name.split(/\s+/)[0] ?? "");
      setStatus("sent");
    } catch (error) {
      console.error("Trial request not delivered:", error);
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  }

  return (
    <dialog ref={dialog} className="trial" aria-labelledby={`${id}-title`} onClose={handleClose} onClick={handleBackdrop}>
      <div className="trial__panel">
        <button type="button" className="trial__close" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {status === "sent" ? (
          <div className="trial__done" role="status">
            <h2 id={`${id}-title`} className="trial__title">
              Request received
            </h2>
            <p>Thanks{firstName ? `, ${firstName}` : ""}. We’ll contact you to get your trial started.</p>
            <button ref={doneButton} type="button" className="button button--primary" onClick={close}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2 id={`${id}-title`} className="trial__title">
              Request My <span className="nowrap">{plan.trialDays}-Day</span> Free Trial
            </h2>
            <p className="trial__lead">Tell us where to reach you and we’ll contact you to get your trial started.</p>

            <div className="trial__fields">
              <div className="field">
                <label htmlFor={`${id}-name`}>Your name</label>
                <input ref={firstField} id={`${id}-name`} name="name" type="text" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor={`${id}-business`}>Business name</label>
                <input id={`${id}-business`} name="business" type="text" autoComplete="organization" required />
              </div>
              <div className="field">
                <label htmlFor={`${id}-trade`}>Trade</label>
                <select id={`${id}-trade`} name="trade" required value={trade} onChange={(event) => setTrade(event.target.value)}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {tradeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="trial__pair">
                <div className="field">
                  <label htmlFor={`${id}-phone`}>Phone</label>
                  <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
                </div>
                <div className="field">
                  <label htmlFor={`${id}-email`}>Email</label>
                  <input id={`${id}-email`} name="email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div className="trial__hp" aria-hidden="true">
                <label htmlFor={`${id}-website`}>Website</label>
                <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
            </div>

            {status === "error" ? (
              <p className="trial__error" role="alert">
                That didn’t send. Please try again in a moment
                {site.phone || site.supportEmail ? (
                  <>
                    , or reach us at {site.phone ? <a href={`tel:${site.phone}`}>{formatPhone(site.phone)}</a> : null}
                    {site.phone && site.supportEmail ? " or " : null}
                    {site.supportEmail ? <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> : null}
                  </>
                ) : null}
                .
              </p>
            ) : null}

            <button type="submit" className="button button--primary button--wide" aria-disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Request my free trial"}
            </button>
            <p className="trial__terms">{termsSentence}</p>
          </form>
        )}
      </div>
    </dialog>
  );
}
