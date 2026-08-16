/**
 * Marks placeholder entries as placeholder.
 *
 * Rendered only while `hasSampleArticles()` is true, so it removes itself the
 * moment every entry in `src/data/blog.ts` is switched to `sample: false`.
 * It exists so no reader — and no reviewer — mistakes sample copy for published
 * FinVibe research.
 */
export default function SampleNotice() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
      <p
        role="note"
        className="rounded-xl border border-lime/25 bg-lime/[0.04] px-5 py-4 font-body text-xs leading-relaxed text-white/60"
      >
        <span className="font-semibold uppercase tracking-[0.2em] text-lime">
          Sample content
        </span>
        <span className="mt-1.5 block">
          The entries below are placeholders used to build this page. They are not
          published FinVibe Capital research and carry no investment
          recommendation.
        </span>
      </p>
    </div>
  )
}
