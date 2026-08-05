import type { SchemaDocument } from '@/lib/structured-data'

/**
 * Renders Schema.org JSON-LD as a native `<script>` tag.
 *
 * Per the Next.js JSON-LD guide, a native `<script>` is correct here rather
 * than `next/script` — JSON-LD is data, not executable code. `<` is escaped
 * to its unicode equivalent to prevent XSS via injected markup.
 *
 * Renders no visible output.
 */
export default function JsonLd({ data }: { data: SchemaDocument | SchemaDocument[] }) {
  const payload = Array.isArray(data) ? data : [data]

  return (
    <>
      {payload.map((schema, index) => (
        <script
          key={schema['@id'] ?? index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </>
  )
}
