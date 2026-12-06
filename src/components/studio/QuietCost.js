"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BookCall from "@/components/BookCall";

/**
 * "What is staying quiet costing you?" A small calculator for the homepage.
 *
 * Every input is the visitor's own number: what a customer is worth, how
 * many enquiries become customers, and how many more enquiries a month they
 * think steady marketing could bring. We make no promise about that last
 * figure; the point is to show what those enquiries add up to over a year,
 * and that they go to a competitor who does show up.
 */

const CURRENCIES = {
  INR: {
    sign: "₹",
    values: [5000, 10000, 25000, 50000, 100000, 200000, 500000, 1000000, 2500000, 5000000],
    start: 4,
  },
  USD: {
    sign: "$",
    values: [100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000],
    start: 3,
  },
};

const trim = (x, d) => x.toFixed(d).replace(/\.0$/, "");

function money(n, cur) {
  const sign = CURRENCIES[cur].sign;
  const r = Math.round(n);
  if (cur === "INR") {
    if (r >= 1e7) return `${sign}${trim(r / 1e7, r >= 1e8 ? 0 : 1)} Cr`;
    if (r >= 1e5) return `${sign}${trim(r / 1e5, r >= 1e6 ? 0 : 1)} L`;
    return `${sign}${r.toLocaleString("en-IN")}`;
  }
  if (r >= 1e6) return `${sign}${trim(r / 1e6, 1)}M`;
  if (r >= 1e4) return `${sign}${Math.round(r / 1e3)}K`;
  return `${sign}${r.toLocaleString("en-US")}`;
}

/** Eases a number toward its target so results roll rather than jump. */
function useTween(target) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(target);
      from.current = target;
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / 600);
      const e = 1 - Math.pow(1 - k, 3);
      const cur = a + (target - a) * e;
      setV(cur);
      from.current = cur;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

function Slider({ id, label, value, display, min, max, step = 1, onChange, note }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="qc-field">
      <div className="qc-field-top">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": `${pct}%` }}
      />
      {note ? <p className="qc-note">{note}</p> : null}
    </div>
  );
}

export default function QuietCost() {
  const [cur, setCur] = useState("INR");
  const [valueIdx, setValueIdx] = useState(CURRENCIES.INR.start);
  const [extra, setExtra] = useState(10);
  const [close, setClose] = useState(20);

  const c = CURRENCIES[cur];
  const value = c.values[valueIdx];

  const customersYear = extra * (close / 100) * 12;
  const lostYear = customersYear * value;
  const perDay = lostYear / 365;

  const shownYear = useTween(lostYear);
  const shownDay = useTween(perDay);
  const shownCustomers = useTween(customersYear);

  const switchCur = (k) => {
    setCur(k);
    setValueIdx(CURRENCIES[k].start);
  };

  return (
    <section className="qc">
      <div className="container">
        <div className="qc-head">
          <div className="x-label">The cost of staying quiet</div>
          <h2 className="x-h2">
            Every month you don&apos;t market, someone <em className="ital">else</em> gets the call.
          </h2>
          <p className="qc-intro">
            Your buyers are still searching, scrolling and asking around. If you are not in front of
            them, a competitor is. Put in your own numbers and see what that adds up to.
          </p>
        </div>

        <div className="qc-grid">
          <div className="qc-inputs">
            <div className="qc-cur" role="group" aria-label="Currency">
              {Object.keys(CURRENCIES).map((k) => (
                <button
                  key={k}
                  type="button"
                  className={k === cur ? "is-on" : ""}
                  aria-pressed={k === cur}
                  onClick={() => switchCur(k)}
                >
                  {CURRENCIES[k].sign} {k}
                </button>
              ))}
            </div>

            <Slider
              id="qc-value"
              label="What one new customer is worth to you"
              value={valueIdx}
              display={money(value, cur)}
              min={0}
              max={c.values.length - 1}
              onChange={setValueIdx}
            />
            <Slider
              id="qc-extra"
              label="Extra enquiries a month that steady marketing could bring"
              value={extra}
              display={`${extra} a month`}
              min={1}
              max={100}
              onChange={setExtra}
              note="Your own estimate. Be as cautious as you like."
            />
            <Slider
              id="qc-close"
              label="How many enquiries become customers"
              value={close}
              display={`${close}%`}
              min={1}
              max={60}
              onChange={setClose}
            />
          </div>

          <div className="qc-result" aria-live="polite">
            <div className="qc-result-label">Business going to competitors in a year</div>
            <div className="qc-big">{money(shownYear, cur)}</div>
            <dl className="qc-stats">
              <div>
                <dt>{Math.round(shownCustomers)}</dt>
                <dd>customers they win instead of you</dd>
              </div>
              <div>
                <dt>{money(shownDay, cur)}</dt>
                <dd>for every day you wait</dd>
              </div>
            </dl>

            <div className="qc-months" aria-hidden="true">
              {Array.from({ length: 12 }, (_, m) => (
                <span key={m} style={{ "--h": `${((m + 1) / 12) * 100}%`, "--d": `${m * 40}ms` }} />
              ))}
            </div>
            <div className="qc-months-label" aria-hidden="true">
              <span>Month 1</span>
              <span>Month 12</span>
            </div>

            <div className="qc-actions">
              <Link href="/pricing" className="qc-cta">
                Get custom pricing <span aria-hidden="true">→</span>
              </Link>
              <BookCall variant="outline">Book a strategy call</BookCall>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
