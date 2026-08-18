import Image from 'next/image'
import type { Article } from '@/data/blog'

/**
 * Article artwork.
 *
 * When an article carries a real `image`, it renders through `next/image` with
 * the alt text supplied alongside it. Until then it renders branded placeholder
 * art built from the existing `.bg-grid` / `.bg-dot` utilities in `globals.css`
 * — no stock photography, and no invented alt text describing an image that
 * carries no information. The placeholder is decorative, so it is hidden from
 * assistive technology; the category it displays is already announced as text
 * in the card itself.
 */
export default function ArticleImage({
  article,
  priority = false,
  sizes,
}: {
  article: Article
  priority?: boolean
  sizes?: string
}) {
  if (article.image) {
    return (
      <Image
        src={article.image}
        alt={article.imageAlt ?? ''}
        fill
        sizes={sizes ?? '(max-width: 768px) 100vw, 33vw'}
        priority={priority}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-br from-navy via-[#001050] to-[#000820]"
    >
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="absolute inset-0 bg-dot" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-heading text-[clamp(1.1rem,3.5vw,2rem)] uppercase tracking-[0.3em] text-lime/25">
          {article.category}
        </span>
      </div>
      <div className="absolute inset-0 bg-lime/0 group-hover:bg-lime/5 transition-colors duration-300" />
    </div>
  )
}
