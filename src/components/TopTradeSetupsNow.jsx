"use client";

import { useState } from "react";
import Link from "next/link";
import { BarChart2, ArrowRight } from "lucide-react";
import CurrencyList from "./CurrencyList";

function normalizeToTen(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  // If API ever sends 0–100 scale, normalize down to 0–10; otherwise keep 0–10
  const scaled = num > 10 ? num / 10 : num;
  return Math.max(0, Math.min(10, scaled));
}

function formatScoreTen(value) {
  const score = normalizeToTen(value);
  return score.toFixed(2);
}

function getBarColorClass(score10) {
  if (score10 <= 3) return "bg-[#ef4444]"; // Weak (0–3)
  if (score10 <= 7) {
    if (score10 >= 6) return "bg-[#14b8a6]"; // Upper-neutral teal
    if (score10 >= 4.4) return "bg-[#06b6d4]"; // Mid-neutral cyan
    return "bg-[#3b82f6]"; // Lower-neutral blue
  }
  return "bg-[#10b981]"; // Strong (7.1–10)
}

export default function LiveMeterAndSetups({ dashboardHref = "/forex-api" }) {
  const [currencies, setCurrencies] = useState([]);

  const validCurrencies = Array.isArray(currencies)
    ? currencies.filter(
        (c) => c && typeof c.code === "string" && Number.isFinite(Number(c.strength))
      )
    : [];

  const sortedForBars = [...validCurrencies].sort(
    (a, b) => normalizeToTen(b.strength) - normalizeToTen(a.strength)
  );

  const strongest = sortedForBars[0] ?? null;
  const weakest =
    sortedForBars.length > 0 ? sortedForBars[sortedForBars.length - 1] : null;

  const bullishPair =
    strongest && weakest ? `${strongest.code}/${weakest.code}` : "USD/NZD";
  const bearishPair =
    strongest && weakest ? `${weakest.code}/${strongest.code}` : "NZD/JPY";

  return (
    <section className="max-w-6xl mx-auto w-full px-4 py-4 sm:py-6 space-y-5">
      {/* Keep CurrencyList mounted so its fetch + auto-refresh + onDataChange runs cleanly */}
      <div className="hidden" aria-hidden="true">
        <CurrencyList
          onDataChange={(items) => {
            setCurrencies(items);
          }}
        />
      </div>

      {/* Top 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* LEFT BOX: CURRENCY STRENGTH (LIVE) — 0–10 SCALE */}
        <div className="rounded-2xl border border-gray-200 dark:border-slate-700/70 bg-white dark:bg-gradient-to-b dark:from-[#1a222e] dark:to-[#131922] p-5 sm:p-6 text-gray-900 dark:text-slate-100 shadow-sm dark:shadow-xl flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-slate-200">
                CURRENCY STRENGTH (LIVE)
              </h2>
              <span className="text-xs font-medium text-gray-500 dark:text-slate-400">
                Scale 0–10
              </span>
            </div>

            {sortedForBars.length === 0 ? (
              <div className="space-y-3.5 py-2">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div key={idx} className="flex items-center gap-3 animate-pulse">
                    <div className="h-4 w-10 rounded bg-gray-200 dark:bg-slate-700/70" />
                    <div className="h-2.5 flex-1 rounded-full bg-gray-200 dark:bg-slate-700/70" />
                    <div className="h-4 w-10 rounded bg-gray-200 dark:bg-slate-700/70" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {sortedForBars.map((item) => {
                  const score10 = normalizeToTen(item.strength);
                  const pct = score10 * 10;
                  const displayScore = formatScoreTen(item.strength);
                  const barColor = getBarColorClass(score10);

                  return (
                    <div
                      key={item.code}
                      className="grid grid-cols-[44px_1fr_44px] items-center gap-3"
                    >
                      <span className="text-xs sm:text-sm font-bold tracking-wide text-gray-900 dark:text-slate-100">
                        {item.code}
                      </span>

                      <div className="h-2.5 w-full rounded-full bg-gray-100 dark:bg-slate-800/95 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <span className="text-right text-xs sm:text-sm font-bold tabular-nums text-gray-900 dark:text-white">
                        {displayScore}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Legend */}
          <div className="mt-6 pt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs font-medium text-gray-600 dark:text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#ef4444] inline-block" />
              <span>Weak (0–3)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#06b6d4] inline-block" />
              <span>Neutral (3.1–7)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#10b981] inline-block" />
              <span>Strong (7.1–10)</span>
            </div>
          </div>
        </div>

        {/* RIGHT BOX: TOP TRADE SETUPS NOW — 0–10 SCALE */}
        <div className="rounded-2xl border border-gray-200 dark:border-slate-700/70 bg-white dark:bg-gradient-to-b dark:from-[#1a222e] dark:to-[#131922] p-5 sm:p-6 text-gray-900 dark:text-slate-100 shadow-sm dark:shadow-xl flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <span className="text-base leading-none" aria-hidden="true">
                🔥
              </span>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-slate-200">
                TOP TRADE SETUPS NOW
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-slate-400 mb-1">
                  Strongest
                </p>
                <p className="text-lg sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {strongest ? strongest.code : "USD"}{" "}
                  <span className="font-semibold text-gray-700 dark:text-slate-200">
                    ({strongest ? formatScoreTen(strongest.strength) : "9.50"})
                  </span>
                </p>
              </div>

              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-slate-400 mb-1">
                  Weakest
                </p>
                <p className="text-lg sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {weakest ? weakest.code : "NZD"}{" "}
                  <span className="font-semibold text-gray-700 dark:text-slate-200">
                    ({weakest ? formatScoreTen(weakest.strength) : "1.00"})
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-slate-300">
                Suggested Pairs
              </p>

              <div className="pb-4 border-b border-gray-200 dark:border-slate-700/60">
                <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-slate-400 mb-1">
                  Bullish Focus
                </p>
                <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
                  {bullishPair}{" "}
                  <span className="text-xs sm:text-sm font-normal text-gray-500 dark:text-slate-400">
                    (Strongest vs. Weakest)
                  </span>
                </p>
              </div>

              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-slate-400 mb-1">
                  Bearish Focus
                </p>
                <p className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">
                  {bearishPair}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href={dashboardHref}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-slate-700/80 bg-gray-50 dark:bg-[#1a222d] px-4 py-3 text-xs sm:text-sm font-semibold text-gray-800 dark:text-slate-200 transition hover:border-gray-300 hover:bg-gray-100 dark:hover:border-slate-600 dark:hover:bg-[#222c3a]"
            >
              <BarChart2 className="h-4 w-4 text-gray-600 dark:text-slate-300 shrink-0" />
              <span>View Full Trade Setup Dashboard</span>
            </Link>
          </div>
        </div>
      </div>

      {/* BOTTOM FULL-WIDTH API BANNER */}
      {/* BOTTOM FULL-WIDTH API BANNER (With Emerald-Teal-Blue Gradient Border) */}
      <div className="rounded-2xl p-[1.5px] bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 shadow-sm dark:shadow-[0_0_25px_rgba(16,185,129,0.12)]">
        <div className="rounded-[14px] bg-white dark:bg-gradient-to-b dark:from-[#1a222e] dark:to-[#131922] p-5 sm:p-7 text-gray-900 dark:text-slate-100 transition-colors">
          <div className="max-w-2xl space-y-2.5">
            <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-gray-900 dark:text-white">
              FOREX CURRENCY STRENGTH API
            </h3>

            <p className="text-xs sm:text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <span className="mr-1" aria-hidden="true">
                ⚡
              </span>
              Automate this data in your MT4/MT5 EA or Telegram Bot. Get JSON
              scores for all 8 major currencies via REST API. Free trial key
              with 100 requests.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/forex-api"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#10b981] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#059669]"
              >
                <span>Get Free API Key</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                href="/forex-api#pricing"
                className="inline-flex items-center justify-center rounded-lg border border-gray-300 dark:border-slate-600/80 bg-gray-50 dark:bg-slate-900/40 px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-800 dark:text-slate-200 transition hover:bg-gray-100 dark:hover:border-slate-500 dark:hover:bg-slate-800/60"
              >
                View API Docs &amp; Pricing ($10/mo)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}