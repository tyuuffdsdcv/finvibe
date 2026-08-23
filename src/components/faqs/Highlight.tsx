/**
 * Wraps every case-insensitive occurrence of `query` in `text` with a `<mark>`.
 *
 * Used only while the FAQ search box holds a value, so a visitor can see why a
 * result matched — particularly useful when the hit is in the answer body
 * rather than in the question they can already read.
 *
 * The query is escaped before it reaches the regular expression, so a visitor
 * typing `c++` or `$100 (min)` gets a literal search instead of a syntax error.
 * When the query is empty, the text is returned untouched and no `<mark>` is
 * emitted at all.
 */
export default function Highlight({
  text,
  query,
}: {
  text: string
  query: string
}) {
  const needle = query.trim()
  if (!needle) return <>{text}</>

  const pattern = new RegExp(`(${needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  const parts = text.split(pattern)

  return (
    <>
      {parts.map((part, i) =>
        // `split` with one capture group puts matches at every odd index.
        i % 2 === 1 ? (
          <mark key={i} className="hl">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  )
}
