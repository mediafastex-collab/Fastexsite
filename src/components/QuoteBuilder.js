"use client";

import { useRef, useState } from "react";
import BookCall from "@/components/BookCall";
import { quoteServices } from "@/data/quote";
import { site } from "@/data/site";
import { metaTrack, newEventId, track } from "@/lib/track";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALL = "all";

/**
 * Custom pricing in a few taps. Pick a service, answer five quick
 * questions, leave an email. The answers go to the team by email
 * (functions/api/quote.js) and someone replies with a quote.
 *
 * Picking "All services" skips the questions and offers a call instead,
 * since a full-team scope is easier to shape in conversation.
 */
export default function QuoteBuilder() {
  const [service, setService] = useState(null); // a quoteServices entry, ALL, or null
  const [step, setStep] = useState(0); // 0..4 questions, 5 contact
  const [answers, setAnswers] = useState({});
  const [contact, setContact] = useState({ name: "", email: "", company: "", phone: "", note: "", url2: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const rootRef = useRef(null);

  const focusTop = () =>
    requestAnimationFrame(() => {
      const el = rootRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.5) {
        window.scrollTo({ top: window.scrollY + top - 100, behavior: "smooth" });
      }
    });

  const pick = (s) => {
    setService(s);
    setStep(0);
    setAnswers({});
    setStatus("idle");
    track("quote_service", { service: s === ALL ? "all" : s.key });
    focusTop();
  };

  const reset = () => {
    setService(null);
    setStep(0);
    setAnswers({});
    setStatus("idle");
    focusTop();
  };

  const q = service && service !== ALL ? service.questions[step] : null;
  const total = service && service !== ALL ? service.questions.length : 0;

  const choose = (opt) => {
    const current = answers[q.id] || [];
    if (q.multi) {
      const next = current.includes(opt) ? current.filter((x) => x !== opt) : [...current, opt];
      setAnswers({ ...answers, [q.id]: next });
    } else {
      setAnswers({ ...answers, [q.id]: [opt] });
      // Single choice moves on by itself after a beat, so the tap registers.
      setTimeout(() => setStep((s) => s + 1), 220);
    }
  };

  const update = (e) => {
    const { name, value } = e.target;
    setContact((c) => ({ ...c, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const found = {};
    if (!contact.name.trim()) found.name = "Please add your name.";
    if (!EMAIL_RE.test(contact.email.trim())) found.email = "Please add a valid email, like name@company.com.";
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    const metaEventId = newEventId();
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...contact,
          service: service.key,
          answers: service.questions.map((x) => ({ q: x.q, a: (answers[x.id] || []).join(", ") || "Skipped" })),
          page: window.location.href,
          metaEventId,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed");
      setStatus("sent");
      track("generate_lead", { form_location: "pricing_quote", service: service.key });
      metaTrack("Lead", { eventId: metaEventId });
    } catch {
      setStatus("failed");
    }
    focusTop();
  }

  /* ---------- Step: pick a service ---------- */
  if (!service) {
    return (
      <div className="qb" ref={rootRef}>
        <div className="qb-step-label">Step 1 · Pick what you need</div>
        <ul className="qb-services">
          {quoteServices.map((s) => (
            <li key={s.key}>
              <button type="button" className="qb-service" onClick={() => pick(s)}>
                <span className="qb-service-num">{s.num}</span>
                <span className="qb-service-title">{s.title}</span>
                <span className="qb-service-blurb">{s.blurb}</span>
                <span className="qb-service-go" aria-hidden="true">→</span>
              </button>
            </li>
          ))}
          <li>
            <button type="button" className="qb-service qb-service--all" onClick={() => pick(ALL)}>
              <span className="qb-service-num">All</span>
              <span className="qb-service-title">All services</span>
              <span className="qb-service-blurb">Your complete marketing team, end to end.</span>
              <span className="qb-service-go" aria-hidden="true">→</span>
            </button>
          </li>
        </ul>
      </div>
    );
  }

  /* ---------- All services: book a call ---------- */
  if (service === ALL) {
    return (
      <div className="qb" ref={rootRef}>
        <div className="qb-panel qb-panel--dark">
          <div className="qb-step-label">All services</div>
          <h3 className="qb-q">
            The full team is best planned <em className="ital">together</em>.
          </h3>
          <p className="qb-copy">
            Book a 30-minute call. We look at where you are, what each channel should do, and send you a
            custom proposal and price for the whole system.
          </p>
          <div className="qb-actions">
            <BookCall>Book a strategy call</BookCall>
            <button type="button" className="qb-back" onClick={reset}>
              ← Pick a single service instead
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Sent ---------- */
  if (status === "sent") {
    return (
      <div className="qb" ref={rootRef}>
        <div className="qb-panel qb-panel--done">
          <span className="qb-tick" aria-hidden="true">✓</span>
          <h3 className="qb-q">
            Thank you, {contact.name.trim().split(" ")[0]}. We&apos;re <em className="ital">on it</em>.
          </h3>
          <p className="qb-copy">
            Your answers for {service.title} are with our team. We&apos;ll reach out to {contact.email.trim()}{" "}
            soon with your custom pricing. Want to talk sooner?
          </p>
          <div className="qb-actions">
            <BookCall>Book a call now</BookCall>
            <button type="button" className="qb-back" onClick={reset}>
              Price another service
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Questions, then contact ---------- */
  const onContact = step >= total;
  const progress = Math.min(step, total) / (total + 1);

  return (
    <div className="qb" ref={rootRef}>
      <div className="qb-panel">
        <div className="qb-bar">
          <button
            type="button"
            className="qb-back"
            onClick={() => (step === 0 ? reset() : setStep(step - 1))}
          >
            ← Back
          </button>
          <span className="qb-svc">
            {service.num} · {service.title}
          </span>
          <span className="qb-count">{onContact ? "Last step" : `${step + 1} of ${total}`}</span>
        </div>
        <div className="qb-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${onContact ? 1 : progress + 0.08})` }} />
        </div>

        {!onContact ? (
          <div className="qb-question" key={q.id}>
            <h3 className="qb-q">{q.q}</h3>
            {q.multi ? <p className="qb-hint">Pick all that apply.</p> : null}
            <div className="qb-options" role="group" aria-label={q.q}>
              {q.options.map((opt) => {
                const on = (answers[q.id] || []).includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`qb-opt${on ? " is-on" : ""}`}
                    aria-pressed={on}
                    onClick={() => choose(opt)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            <div className="qb-next-row">
              {q.multi ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!(answers[q.id] || []).length}
                  onClick={() => setStep(step + 1)}
                >
                  Next →
                </button>
              ) : null}
              <button type="button" className="qb-skip" onClick={() => setStep(step + 1)}>
                Skip
              </button>
            </div>
          </div>
        ) : (
          <form className="qb-question qb-form" onSubmit={submit} noValidate>
            <h3 className="qb-q">
              Where should we send your <em className="ital">custom pricing</em>?
            </h3>
            <p className="qb-hint">Our team reads every request and will reach out to you soon.</p>
            <div className="qb-fields">
              <label>
                <span>Your name *</span>
                <input name="name" value={contact.name} onChange={update} autoComplete="name" aria-invalid={!!errors.name} />
                {errors.name ? <em className="qb-err">{errors.name}</em> : null}
              </label>
              <label>
                <span>Email *</span>
                <input
                  name="email"
                  type="email"
                  value={contact.email}
                  onChange={update}
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                />
                {errors.email ? <em className="qb-err">{errors.email}</em> : null}
              </label>
              <label>
                <span>Company</span>
                <input name="company" value={contact.company} onChange={update} autoComplete="organization" />
              </label>
              <label>
                <span>Phone or WhatsApp</span>
                <input name="phone" type="tel" value={contact.phone} onChange={update} autoComplete="tel" />
              </label>
              <label className="qb-wide">
                <span>Anything else we should know?</span>
                <textarea name="note" rows={3} value={contact.note} onChange={update} />
              </label>
              <label className="qb-hp" aria-hidden="true">
                Leave this empty
                <input name="url2" tabIndex={-1} autoComplete="off" value={contact.url2} onChange={update} />
              </label>
            </div>
            {status === "failed" ? (
              <p className="qb-fail" role="alert">
                Sorry, that didn&apos;t send. Please try again, email{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>, or book a call.
              </p>
            ) : null}
            <div className="qb-next-row">
              <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Get my custom pricing →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
