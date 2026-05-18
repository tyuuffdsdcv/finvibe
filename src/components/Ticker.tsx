const MARKETS_A = [
  { sym: 'EUR/USD', val: '1.0873', chg: '+0.12%', up: true },
  { sym: 'XAU/USD', val: '2,345.6', chg: '+0.34%', up: true },
  { sym: 'BTC/USD', val: '67,234', chg: '-1.23%', up: false },
  { sym: 'SPX 500', val: '5,234.1', chg: '+0.45%', up: true },
  { sym: 'GBP/USD', val: '1.2734', chg: '-0.08%', up: false },
  { sym: 'CRUDE OIL', val: '82.34', chg: '+0.23%', up: true },
  { sym: 'NASDAQ', val: '18,432', chg: '+0.67%', up: true },
  { sym: 'USD/JPY', val: '153.45', chg: '-0.15%', up: false },
  { sym: 'ETH/USD', val: '3,421', chg: '+2.1%', up: true },
  { sym: 'SILVER', val: '27.85', chg: '-0.31%', up: false },
]

const MARKETS_B = [
  { sym: 'USD/CAD', val: '1.3612', chg: '+0.05%', up: true },
  { sym: 'NAS100', val: '18,674', chg: '+0.82%', up: true },
  { sym: 'DOW30', val: '38,924', chg: '+0.19%', up: true },
  { sym: 'AUD/USD', val: '0.6543', chg: '-0.22%', up: false },
  { sym: 'XPT/USD', val: '987.5', chg: '+0.56%', up: true },
  { sym: 'USD/CHF', val: '0.8987', chg: '+0.11%', up: true },
  { sym: 'SOL/USD', val: '168.4', chg: '+3.4%', up: true },
  { sym: 'NGAS', val: '1.934', chg: '-0.9%', up: false },
  { sym: 'EUR/GBP', val: '0.8542', chg: '-0.06%', up: false },
  { sym: 'FTSE100', val: '8,234', chg: '+0.28%', up: true },
]

function TickerItem({ sym, val, chg, up }: { sym: string; val: string; chg: string; up: boolean }) {
  return (
    <span className="inline-flex items-center gap-3 px-8 border-r border-white/[0.06]">
      <span className="font-heading text-[11px] uppercase tracking-wider text-white/50">{sym}</span>
      <span className="font-heading text-sm text-white">{val}</span>
      <span className={`font-body text-[11px] ${up ? 'text-lime' : 'text-red-400'}`}>{chg}</span>
    </span>
  )
}

export default function Ticker() {
  const doubled_a = [...MARKETS_A, ...MARKETS_A]
  const doubled_b = [...MARKETS_B, ...MARKETS_B]

  return (
    <div className="ticker-wrap relative overflow-hidden bg-navy/60 border-y border-white/[0.06] py-3 backdrop-blur-sm">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-navy to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-navy to-transparent z-10 pointer-events-none" />

      {/* Row 1 → left */}
      <div className="flex animate-ticker-left whitespace-nowrap">
        {doubled_a.map((m, i) => (
          <TickerItem key={`a-${i}`} {...m} />
        ))}
      </div>

      {/* Row 2 → right */}
      <div className="mt-2 flex animate-ticker-right whitespace-nowrap">
        {doubled_b.map((m, i) => (
          <TickerItem key={`b-${i}`} {...m} />
        ))}
      </div>
    </div>
  )
}
