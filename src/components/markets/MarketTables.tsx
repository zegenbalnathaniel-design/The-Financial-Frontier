"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Globe2, Layers, Table2 } from "lucide-react";
import { useMarkets } from "@/components/live/LiveDataProvider";
import type { StockQuote } from "@/lib/live/markets";
import type { WorldMove } from "@/lib/live/worldMarkets";

// The detail half of /markets: sector averages, a sortable table of every stock on the
// board, and world markets grouped by region. Everything reads the same live board as
// Market Pulse (/api/markets, polled every 5 min) — nothing here is invented.

const sign = (n: number) => (n > 0 ? "+" : "");
const pct = (n: number) => `${sign(n)}${n.toFixed(2)}%`;
const money = (n: number) => `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const cap = (bn?: number) => (bn == null ? "—" : bn >= 1000 ? `$${(bn / 1000).toFixed(2)}tn` : `$${bn.toFixed(0)}bn`);
const tone = (n: number) => (n > 0 ? "text-pos" : n < 0 ? "text-neg" : "text-muted");

const REGIONS: { name: string; codes: string[] }[] = [
  { name: "Americas", codes: ["US", "CA", "MX", "BR", "AR", "CL"] },
  { name: "Europe", codes: ["GB", "DE", "FR", "IT", "ES", "CH", "TR"] },
  { name: "Asia-Pacific", codes: ["JP", "CN", "IN", "KR", "ID", "MY", "SG", "AU", "NZ"] },
  { name: "Middle East & Africa", codes: ["SA", "AE", "ZA"] },
];

function Skeleton({ rows = 6 }: { rows?: number }) {
  return <div className="space-y-2">{Array.from({ length: rows }).map((_, i) => <div key={i} className="h-8 animate-pulse rounded bg-white/[0.04]" />)}</div>;
}

function Sectors({ stocks }: { stocks: StockQuote[] }) {
  const rows = useMemo(() => {
    const by = new Map<string, StockQuote[]>();
    for (const s of stocks) by.set(s.sector, [...(by.get(s.sector) ?? []), s]);
    return Array.from(by, ([sector, list]) => ({
      sector, n: list.length,
      avg: list.reduce((t, s) => t + s.changePct, 0) / list.length,
      best: [...list].sort((a, b) => b.changePct - a.changePct)[0],
    })).sort((a, b) => b.avg - a.avg);
  }, [stocks]);
  const max = Math.max(0.5, ...rows.map((r) => Math.abs(r.avg)));
  return (
    <div className="glass-liquid p-5 lg:sticky lg:top-24 lg:self-start">
      <p className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ink"><Layers size={15} className="text-violet" /> Sectors today</p>
      <p className="mt-1 text-xs text-muted">Average move of the board&rsquo;s stocks in each sector (equal-weighted).</p>
      <div className="mt-4 space-y-2.5">
        {rows.length === 0 ? <Skeleton rows={5} /> : rows.map((r) => (
          <div key={r.sector}>
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-ink">{r.sector} <span className="font-mono text-[10px] text-muted2">· {r.n}</span></span>
              <span className={`font-mono font-semibold ${tone(r.avg)}`}>{pct(r.avg)}</span>
            </div>
            <div className="relative mt-1 h-1.5 rounded-full bg-white/[0.06]">
              <span className="absolute inset-y-0 left-1/2 w-px bg-white/20" />
              <span className={`absolute inset-y-0 rounded-full ${r.avg >= 0 ? "bg-emerald/80" : "bg-neg/80"}`}
                style={r.avg >= 0 ? { left: "50%", width: `${(r.avg / max) * 50}%` } : { right: "50%", width: `${(-r.avg / max) * 50}%` }} />
            </div>
            <p className="mt-0.5 font-mono text-[9px] text-muted2">leader {r.best.symbol} {pct(r.best.changePct)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

type Key = "symbol" | "sector" | "price" | "changePct" | "marketCap";

function StockTable({ stocks }: { stocks: StockQuote[] }) {
  const [key, setKey] = useState<Key>("changePct");
  const [desc, setDesc] = useState(true);
  const [sector, setSector] = useState<string>("All");
  const sectors = useMemo(() => ["All", ...Array.from(new Set(stocks.map((s) => s.sector))).sort()], [stocks]);
  const rows = useMemo(() => {
    const list = sector === "All" ? stocks : stocks.filter((s) => s.sector === sector);
    return [...list].sort((a, b) => {
      const va = a[key] ?? -Infinity, vb = b[key] ?? -Infinity;
      const c = typeof va === "string" ? va.localeCompare(vb as string) : (va as number) - (vb as number);
      return desc ? -c : c;
    });
  }, [stocks, key, desc, sector]);
  const sortBy = (k: Key) => { if (k === key) setDesc(!desc); else { setKey(k); setDesc(k !== "symbol" && k !== "sector"); } };
  const Th = ({ k, label, right }: { k: Key; label: string; right?: boolean }) => (
    <th className={`px-3 py-2 font-normal ${right ? "text-right" : "text-left"}`}>
      <button onClick={() => sortBy(k)} className={`inline-flex items-center gap-1 hover:text-ink ${key === k ? "text-ink" : ""}`}>
        {label}{key === k ? (desc ? <ArrowDown size={11} /> : <ArrowUp size={11} />) : <ArrowUpDown size={11} className="opacity-40" />}
      </button>
    </th>
  );
  return (
    <div className="glass-liquid p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ink"><Table2 size={15} className="text-electric" /> Every stock on the board</p>
        <div className="flex flex-wrap gap-1.5">
          {sectors.map((s) => (
            <button key={s} onClick={() => setSector(s)}
              className={`rounded-full border px-2.5 py-0.5 text-[11px] transition-colors ${sector === s ? "border-electric/50 bg-electric/10 text-ink" : "border-white/10 text-muted hover:text-ink"}`}>{s}</button>
          ))}
        </div>
      </div>
      {stocks.length === 0 ? <div className="mt-4"><Skeleton rows={8} /></div> : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="font-mono text-[10px] uppercase tracking-wider text-muted2">
              <tr className="border-b border-white/[0.06]">
                <Th k="symbol" label="Company" /><Th k="sector" label="Sector" /><Th k="price" label="Price" right />
                <Th k="changePct" label="Today" right /><th className="px-3 py-2 text-left font-normal">Day range</th><Th k="marketCap" label="Mkt cap" right />
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => {
                const lo = Math.min(s.low, s.prevClose), hi = Math.max(s.high, s.prevClose);
                const at = ((s.price - lo) / (hi - lo || 1)) * 100;
                return (
                  <tr key={s.symbol} className="border-b border-white/[0.04] hover:bg-white/[0.025]">
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2.5">
                        {s.logo ? <img src={s.logo} alt="" loading="lazy" className="h-6 w-6 rounded-md bg-white object-contain p-0.5" />
                          : <span className="grid h-6 w-6 place-items-center rounded-md bg-white/5 text-[10px] text-ink">{s.symbol[0]}</span>}
                        <span className="font-mono text-xs font-semibold text-ink">{s.symbol}</span>
                        <span className="truncate text-xs text-muted">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-xs text-muted">{s.sector}</td>
                    <td className="px-3 py-2 text-right font-mono text-xs text-ink">{money(s.price)}</td>
                    <td className={`px-3 py-2 text-right font-mono text-xs font-semibold ${tone(s.changePct)}`}>{pct(s.changePct)}</td>
                    <td className="px-3 py-2">
                      <div className="relative h-1 w-28 rounded-full bg-white/10" title={`Low ${money(s.low)} · High ${money(s.high)}`}>
                        <span className="absolute -top-1 h-3 w-1 -translate-x-1/2 rounded-full bg-ink" style={{ left: `${at}%` }} />
                      </div>
                    </td>
                    <td className="px-3 py-2 text-right font-mono text-xs text-muted">{cap(s.marketCap)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function WorldByRegion({ world }: { world: WorldMove[] }) {
  const byCode = new Map(world.map((w) => [w.country, w]));
  return (
    <div className="glass-liquid p-5">
      <p className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ink"><Globe2 size={15} className="text-cyan" /> World markets by region</p>
      <p className="mt-1 text-xs text-muted">Each market via its US-listed country ETF — so moves are in dollars and reflect the latest New York session.</p>
      {world.length === 0 ? <div className="mt-4"><Skeleton /></div> : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REGIONS.map((r) => {
            const list = r.codes.map((c) => byCode.get(c)).filter(Boolean) as WorldMove[];
            if (!list.length) return null;
            const avg = list.reduce((t, w) => t + w.changePct, 0) / list.length;
            return (
              <div key={r.name}>
                <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted2">{r.name}</p>
                  <p className={`font-mono text-[11px] font-semibold ${tone(avg)}`}>avg {pct(avg)}</p>
                </div>
                <ul className="mt-2 space-y-1">
                  {[...list].sort((a, b) => b.changePct - a.changePct).map((w) => (
                    <li key={w.country} className="flex items-center justify-between text-xs" title={`${w.source} · ${w.asOf}`}>
                      <span className="text-ink">{w.market} <span className="font-mono text-[9px] text-muted2">{w.etf}</span></span>
                      <span className={`font-mono ${tone(w.changePct)}`}>{pct(w.changePct)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function MarketTables() {
  const { board } = useMarkets();
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_2.4fr]">
        <Sectors stocks={board.stocks} />
        <StockTable stocks={board.stocks} />
      </div>
      <WorldByRegion world={board.world ?? []} />
    </div>
  );
}
