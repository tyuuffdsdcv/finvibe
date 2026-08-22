/**
 * Inline risk warning.
 *
 * Distinct from the collapsible `RiskDisclaimer` in the page footer: that one is
 * the full site-wide disclosure and starts closed, while this is a short,
 * always-visible warning placed in the reading flow.
 *
 * `/faqs` carries the wording that ships with the source FAQ document; the other
 * pages pass their own. It renders as a `<p role="note">` so assistive
 * technology announces it as an aside rather than as body copy.
 */
export default function RiskNote({ text }: { text: string }) {
  return (
    <div className="bg-navy">
      <div className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-24 lg:px-24">
        <p
          role="note"
          className="flex gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.03] px-5 py-4 font-body text-[11px] leading-relaxed text-white/55 md:text-xs"
        >
          <span aria-hidden="true" className="shrink-0 text-red-400/70">
            ⚠
          </span>
          <span>{text}</span>
        </p>
      </div>
    </div>
  )
}
