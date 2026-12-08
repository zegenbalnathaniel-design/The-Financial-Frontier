import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLatestReport } from "@/lib/reports";
import Reveal from "@/components/Reveal";
import MarketPulse from "@/components/markets/MarketPulse";
import MarketTables from "@/components/markets/MarketTables";

export const metadata: Metadata = {
  title: "Markets — The Financial Frontier",
  description: "Live US stocks, the major indices, sectors and 24 world stock markets — refreshed every five minutes.",
};

// The page shell is static; every live number arrives client-side from /api/markets
// (Finnhub, with Alpha Vantage as the world-markets backup) via LiveDataProvider.
export default function MarketsPage() {
  const report = getLatestReport();
  const monthly = report?.charts.activityIndex ?? [];
  const isReturns = /return|market/i.test(report?.charts.activityTitle ?? "");
  const max = Math.max(1, ...monthly.map((d) => Math.abs(d.value)));

  return (
    <div className="shell py-20">
      <Reveal>
        <p className="kicker">Live · refreshed every 5 minutes</p>
        <h1 className="h-display mt-5 text-4xl sm:text-5xl">Markets</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Today&rsquo;s session in one place: the major US indices, the biggest companies sized by value, every sector,
          and two dozen stock markets around the world. Quotes come straight from the exchange feed &mdash; if it&rsquo;s
          down, the board says so rather than guessing.
        </p>
      </Reveal>

      <section className="mt-12"><MarketPulse /></section>

      <section className="mt-12">
        <Reveal>
          <p className="kicker">The detail</p>
          <h2 className="h-display mt-4 text-2xl sm:text-3xl">Sectors, stocks and the world</h2>
        </Reveal>
        <div className="mt-6"><MarketTables /></div>
      </section>

      {report && isReturns && monthly.length > 0 && (
        <section className="mt-16">
          <Reveal>
            <div className="glass grid gap-8 p-6 lg:grid-cols-[1fr_1.4fr] lg:p-8">
              <div>
                <p className="kicker">From Issue No. {String(report.issueNumber).padStart(2, "0")}</p>
                <h2 className="h-display mt-4 text-2xl">{report.month} in markets</h2>
                <p className="mt-3 text-sm text-muted">{report.standfirst}</p>
                <Link href={`/reports/${report.slug}`} className="btn-primary mt-6">Read &ldquo;{report.title}&rdquo; <ArrowRight size={15} /></Link>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted2">{report.charts.activityTitle}</p>
                <div className="mt-4 space-y-3">
                  {monthly.map((d) => (
                    <div key={d.name} className="grid grid-cols-[6rem_1fr_4rem] items-center gap-3 text-sm">
                      <span className="text-ink">{d.name}</span>
                      <div className="relative h-2.5 rounded-full bg-white/[0.05]">
                        <span className={`absolute inset-y-0 left-0 rounded-full ${d.value >= 0 ? "bg-emerald/80" : "bg-neg/80"}`}
                          style={{ width: `${(Math.abs(d.value) / max) * 100}%` }} />
                      </div>
                      <span className={`text-right font-mono text-xs font-semibold ${d.value >= 0 ? "text-pos" : "text-neg"}`}>{d.value > 0 ? "+" : ""}{d.value}%</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 font-mono text-[9px] text-muted2">Monthly returns as reported in the {report.month} issue; sources listed in the report.</p>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      <p className="mt-10 text-xs text-muted2">
        Indices are tracked through their ETFs (SPY, QQQ, DIA); world markets through US-listed country ETFs. Prices may be
        delayed. Educational use only &mdash; not investment advice.
      </p>
    </div>
  );
}
