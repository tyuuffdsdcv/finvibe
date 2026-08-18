import { formatArticleDate } from '@/data/blog'

/**
 * Category label and publication date.
 *
 * The date is wrapped in `<time dateTime>` so the machine-readable value is
 * present for search engines and AI retrieval alongside the human-readable one.
 */
export default function ArticleMeta({
  category,
  date,
  className = '',
}: {
  category: string
  date: string
  className?: string
}) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`}>
      <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-lime">
        {category}
      </span>
      <span aria-hidden="true" className="h-3 w-px bg-white/20" />
      <time
        dateTime={date}
        className="font-body text-[10px] uppercase tracking-[0.2em] text-white/40"
      >
        {formatArticleDate(date)}
      </time>
    </div>
  )
}
