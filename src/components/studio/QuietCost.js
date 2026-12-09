"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BookCall from "@/components/BookCall";

/**
 * "What is staying quiet costing you?" A small calculator for the homepage.
 *
 * With no marketing budget it shows the loss: customers who go to a
 * competitor. With a budget it shows what marketing brings back, sized so
 * that every rupee spent returns RETURN rupees of profit (stated on the page
 * as an assumption, not a promise). That keeps the "you keep" line positive
 * for any product price, as long as there is marketing behind it.
 */

const VALUES = [
  500, 1000, 2000, 5000, 10000, 25000, 50000, 100000, 200000, 500000, 1000000, 2500000, 5000000,
];
const START = 3; // ₹5,000
const BUDGETS = [
  0, 50000, 60000, 70000, 80000, 100000, 125000, 150000, 200000, 250000, 300000, 400000, 500000,
  750000, 1000000,
];
const RETURN = 3;

const trim = (x, d) => x.toFixed(d).replace(/\.0$/, "");

function money(n) {
  const r = Math.round(n);
  if (r >= 9.95e6) return `₹${trim(r / 1e7, r >= 1e8 ? 0 : 1)} Cr`;
  if (r >= 1e5) return `₹${trim(r / 1e5, r >= 1e6 ? 0 : 1)} L`;
  return `₹${r.toLocaleString("en-IN")}`;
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

const PERIODS = [
  ["day", "Per day"],
  ["month", "Per month"],
  ["year", "Per year"],
];

const per = (m) => ({ day: (m * 12) / 365, month: m, year: m * 12 });

/** Tweens a day/month/year triple together. */
function usePeriods(o) {
  return { day: useTween(o.day), month: useTween(o.month), year: useTween(o.year) };
}

function Row({ label, values, sign, className }) {
  return (
    <tr className={className}>
      <th scope="row">{label}</th>
      {PERIODS.map(([k]) => (
        <td key={k}>
          {sign}
          {money(values[k])}
        </td>
      ))}
    </tr>
  );
}

export default function QuietCost() {
  const [valueIdx, setValueIdx] = useState(START);
  const [missed, setMissed] = useState(2);
  const [budgetIdx, setBudgetIdx] = useState(0);
  // Customers won with marketing: follows the budget unless the visitor
  // drags it higher. Reset whenever the budget or profit changes.
  const [winPick, setWinPick] = useState(null);

  const value = VALUES[valueIdx];
  const budget = BUDGETS[budgetIdx];
  const marketing = budget > 0;

  // Customers a month: those lost with no marketing, or those won with it.
  const minWon = marketing ? Math.ceil((budget * RETURN) / value) : 0;
  const won = marketing ? Math.max(minWon, winPick ?? 0) : 0;
  const wonMax = Math.max(minWon * 3, 20);
  const lost = per(missed * value);
  const gain = per(won * value);
  const cost = per(budget);
  const net = per(won * value - budget);

  const shown = {
    lost: usePeriods(lost),
    gain: usePeriods(gain),
    cost: usePeriods(cost),
    net: usePeriods(net),
  };
  const big = useTween(marketing ? net.year : lost.year);

  return (
    <section className="qc">
      <div className="container">
        <div className="qc-head">
          <div className="x-label">The cost of staying quiet</div>
          <h2 className="x-h2">
            Every month you don&apos;t market, someone <em className="ital">else</em> gets the call.
          </h2>
          <p className="qc-intro">
            Start with no marketing and see what you lose. Then move the budget and see what you keep.
          </p>
        </div>

        <div className="qc-grid">
          <div className="qc-inputs">
            <Slider
              id="qc-value"
              label="Profit from one customer"
              value={valueIdx}
              display={money(value)}
              min={0}
              max={VALUES.length - 1}
              onChange={(v) => {
                setValueIdx(v);
                setWinPick(null);
              }}
              note="What you keep after costs, not the bill amount."
            />
            {marketing ? (
              <Slider
                id="qc-missed"
                label="New customers you win a month"
                value={won}
                display={won.toLocaleString("en-IN")}
                min={minWon}
                max={wonMax}
                onChange={setWinPick}
                note="Moves with your budget. Drag it higher if you expect more."
              />
            ) : (
              <Slider
                id="qc-missed"
                label="Customers you miss a month"
                value={missed}
                display={missed}
                min={1}
                max={20}
                onChange={setMissed}
                note="Buyers who found a competitor because they never saw you."
              />
            )}
            <Slider
              id="qc-budget"
              label="Your marketing budget a month"
              value={budgetIdx}
              display={marketing ? money(budget) : "₹0 · none"}
              min={0}
              max={BUDGETS.length - 1}
              onChange={(v) => {
                setBudgetIdx(v);
                setWinPick(null);
              }}
            />
          </div>

          <div className={`qc-result${marketing ? " is-on" : ""}`} aria-live="polite">
            <div className="qc-result-label">
              {marketing ? "You keep every year, after marketing" : "Going to competitors every year"}
            </div>
            <div className="qc-big">{money(big)}</div>
            <p className="qc-sub">
              {marketing
                ? `About ${won.toLocaleString("en-IN")} new customers a month from ${money(budget)} of marketing.`
                : `${missed * 12} customers a year who could have been yours.`}
            </p>

            <table className="qc-table">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Line</span>
                  </th>
                  {PERIODS.map(([k, l]) => (
                    <th key={k} scope="col">
                      {l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {marketing ? (
                  <>
                    <Row label="Business you win" values={shown.gain} sign="+" className="qc-row--them" />
                    <Row label="Marketing cost" values={shown.cost} sign="−" className="qc-row--cost" />
                    <Row label="You keep" values={shown.net} sign="+" className="qc-row--net" />
                  </>
                ) : (
                  <>
                    <Row label="Competitor gains" values={shown.lost} sign="+" className="qc-row--them" />
                    <Row label="You lose" values={shown.lost} sign="−" className="qc-row--net is-neg" />
                  </>
                )}
              </tbody>
            </table>

            <p className="qc-verdict">
              {marketing ? (
                <>
                  Every <strong>₹1</strong> on marketing brings back about <strong>₹{RETURN}</strong> in
                  profit.
                </>
              ) : (
                <>
                  That is the cost of staying quiet. <strong>Move the budget slider</strong> to see what
                  marketing brings back.
                </>
              )}
            </p>
            {marketing ? (
              <p className="qc-fine">
                Assumes a {RETURN}x return on spend. Real results depend on your market and offer.
              </p>
            ) : null}

            <div className="qc-actions">
              <BookCall>Win them back</BookCall>
              <Link href="/pricing" className="qc-cta">
                See pricing <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
