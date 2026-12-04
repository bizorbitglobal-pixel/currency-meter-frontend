import Link from "next/link";
import Image from "next/image";
import {
  Download,
  Monitor,
  ArrowRight,
  ShieldCheck,
  Code2,
  BarChart3,
  RefreshCw,
  Sliders,
  Layers,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

const BASE_URL = "https://www.currencystrengthsmeters.com";

export const metadata = {
  title: "Free MT5 Live Currency Strength Service - Download MQ5",
  description:
    "Run live currency strength scores (AUD, CAD, CHF, EUR, GBP, JPY, NZD, USD) directly on your MetaTrader 5 charts with our free real-time strength feed indicator.",
  keywords: [
    "mt5 currency strength indicator",
    "mql5 currency strength service",
    "free mt5 indicator download",
    "metatrader 5 currency strength",
    "live forex strength mt5",
    "CurrencyStrengthService.mq5",
  ],
  alternates: { canonical: `${BASE_URL}/mt5-indicator` },
};

export default function MT5IndicatorPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumbs />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Monitor className="h-3.5 w-3.5" />
              MT5 Expert Service
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Free MT5 Live <span className="text-emerald-600">Currency Strength</span> Service
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Run live currency strength scores directly on your MetaTrader 5 charts using our real-time strength feed. Measures all 8 major currencies (AUD, CAD, CHF, EUR, GBP, JPY, NZD, USD) simultaneously.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="/CurrencyStrengthService.mq5"
                download
                className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
              >
                <Download className="h-5 w-5" />
                Download MQ5 Source
              </a>
              <Link
                href="/forex-api"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95"
              >
                Explore REST API
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-4 text-sm text-slate-500 dark:text-slate-500 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Verified MQL5 Code
              </div>
              <div className="flex items-center gap-1.5">
                <Code2 className="h-4 w-4 text-emerald-500" />
                Open Source
              </div>
            </div>
          </div>

          {/* Right Side: Image/Preview */}
          <div className="relative">
            <div className="absolute -inset-4 bg-emerald-500/10 blur-3xl rounded-full"></div>
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl bg-white dark:bg-slate-900 p-2">
              <Image
                src="/mt5-indicator.png"
                alt="MT5 Currency Strength Indicator Preview"
                width={800}
                height={500}
                className="rounded-xl w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>

        {/* What You Get on Your Chart */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              What You Get on Your MT5 Chart
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Once compiled and started, the service renders an instant strength overlay across your open charts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                8 Major Currencies Live
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Tracks AUD, CAD, CHF, EUR, GBP, JPY, NZD, and USD on a clear 0–100 strength scale with visual bars.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                Strong vs. Weak Signals
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Color-coded momentum highlights strong (&ge;70 green), neutral (31–69 gold), and weak (&le;30 red) currencies at a glance.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                <RefreshCw className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                All Open Charts Synced
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Runs as a lightweight background MT5 Service and auto-refreshes across every open chart every 60 seconds.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                <Sliders className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                Full Source &amp; Custom Inputs
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Inspect the open MQL5 code and customize refresh intervals, X/Y screen offsets, and bar colors anytime.
              </p>
            </div>
          </div>
        </div>

        {/* Setup Instructions */}
        <div className="mt-24 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">How to Setup in MetaTrader 5</h2>
            <p className="text-slate-600 dark:text-slate-400">Follow these 3 simple steps to get live strength data on your platform.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold shadow-lg">1</div>
              <h3 className="font-bold text-lg mb-3 dark:text-white">Enable WebRequest</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                In MT5, go to <strong>Tools &rarr; Options &rarr; Expert Advisors</strong>. Enable &quot;Allow WebRequest for listed URL&quot; and add:
              </p>
              <code className="block mt-4 p-2 bg-slate-50 dark:bg-slate-800 rounded text-[10px] font-mono text-emerald-600 break-all border border-slate-100 dark:border-slate-700">
                https://currency-strength-realtime.vercel.app
              </code>
            </div>

            <div className="relative p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold shadow-lg">2</div>
              <h3 className="font-bold text-lg mb-3 dark:text-white">Compile Source</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Download <code>CurrencyStrengthService.mq5</code> and place it in your MT5 <strong>MQL5/Services</strong> folder. Open it in MetaEditor and press <strong>F7</strong> to compile.
              </p>
            </div>

            <div className="relative p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold shadow-lg">3</div>
              <h3 className="font-bold text-lg mb-3 dark:text-white">Start Service</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Back in MT5, go to <strong>Navigator &rarr; Services</strong>. Right-click <code>CurrencyStrengthService</code> and select <strong>Add Service</strong>. It will now run in the background.
              </p>
            </div>
          </div>
        </div>

        {/* Developer Integration */}
        <div className="mt-24 p-8 sm:p-12 rounded-3xl bg-slate-900 dark:bg-slate-900/50 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Code2 className="w-64 h-64 text-emerald-500" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Need EA Integration?</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              If you&apos;re building a custom EA, automation bot, or private dashboard, our REST API provides the same high-frequency data in a simple JSON format.
            </p>
            <Link
              href="/forex-api"
              className="inline-flex items-center gap-2 text-emerald-400 font-bold hover:text-emerald-300 transition-colors group"
            >
              Learn about our Forex Strength API
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}