import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import styles from './careers.module.css'
import JsonLd from '@/components/JsonLd'
import { buildWebPageSchema, buildBreadcrumbSchema } from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

const FIGMA_ASSETS = {
  hero: 'https://www.figma.com/api/mcp/asset/f322fcf6-3833-40fe-95bb-225fc470aad9.png',
  life: 'https://www.figma.com/api/mcp/asset/04acaa65-c6cb-4a31-a81a-92189d2df92c.png',
  beliefs: 'https://www.figma.com/api/mcp/asset/f781e98e-f9a9-44d6-a06c-b46f353ac3ef.png',
  ctaPattern: 'https://www.figma.com/api/mcp/asset/58748647-a778-4fec-ac7b-5897885f77ae.svg',
} as const

const CAREERS_TITLE = 'Careers | FinVibe Capital'
const CAREERS_DESCRIPTION =
  'Build the future of financial growth with FinVibe Capital. Explore opportunities to join a team building a smarter financial ecosystem.'

// Self-canonical: this page used a bare metadata object, so it inherited the
// root layout's canonical and og:url, both pointing at the home page.
export const metadata: Metadata = buildPageMetadata({
  path: '/careers',
  title: CAREERS_TITLE,
  description: CAREERS_DESCRIPTION,
})

const jsonLd = [
  buildWebPageSchema({ path: '/careers', name: CAREERS_TITLE, description: CAREERS_DESCRIPTION }),
  buildBreadcrumbSchema([{ name: 'Careers', path: '/careers' }]),
]

const values = [
  {
    number: '01',
    title: 'MAKE AN IMPACT',
    body: 'Your work contributes directly to something bigger.',
  },
  {
    number: '02',
    title: 'KEEP GROWING',
    body: 'Learn, experiment and build new skills every day.',
  },
  {
    number: '03',
    title: 'CHALLENGE THE EXPECTED',
    body: 'We believe better ideas come from questioning the obvious.',
  },
  {
    number: '04',
    title: 'MAKE AN IMPACT',
    body: 'Take responsibility. Take initiative. Make things happen.',
  },
]

const beliefs = [
  { title: 'THINK STRATEGICALLY', body: 'Look beyond the task. See the bigger picture.' },
  { title: 'OWNERSHIP', body: 'Take responsibility and make it happen.' },
  { title: 'CURIOSITY', body: 'Keep asking. Keep learning.' },
  { title: 'INTEGRITY', body: 'Trust is earned. Always.' },
  { title: 'COLLABORATION', body: 'Better ideas. Stronger together.' },
]

export default function CareersPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />

      <main className={styles.page}>
        <section className={`${styles.hero} ${styles.container}`} id="career-top">
          <div className={styles.heroCopy}>
            <h1 className={styles.heroTitle}>
              <span>BUILD THE FUTURE OF</span>
              <span className={styles.lime}>FINANCIAL GROWTH</span>
            </h1>
            <p className={styles.heroLead}>Your next move could be your biggest one yet.</p>
            <span className={styles.heroRule} aria-hidden="true" />
            <p className={styles.heroBody}>
              At FinVibe Capital, we’re building more than a trading platform. We’re creating a smarter,
              more connected financial ecosystem for modern investors.
              <br />
              And behind every great platform is a team of people who challenge the ordinary, move with
              purpose and believe there’s always a better way to do things.
            </p>
            <a href="#careers-cta" className={styles.limeButton}>
              EXPLORE OPEN POSITIONS <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className={styles.heroVisual}>
            <img src={FIGMA_ASSETS.hero} alt="FinVibe team members collaborating" className={styles.image} />
          </div>
        </section>

        <section className={`${styles.why} ${styles.container}`} id="why-fin-vibe">
          <h2 className={styles.sectionLabel}>WHY FINVIBE?</h2>
          <div className={styles.whyHeadline}>
            <span>THINK BIGGER.</span>
            <span>MOVE FASTER.</span>
            <span className={styles.lime}>GROW TOGETHER.</span>
          </div>

          <div className={styles.valuesGrid}>
            {values.map((value) => (
              <article key={value.number} className={styles.valueCard}>
                <div className={styles.valueNumber}>{value.number}</div>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.life} ${styles.container}`} id="life-at-finvibe">
          <h2 className={styles.sectionLabel}>LIFE AT FINVIBE</h2>
          <div className={styles.lifeImageWrap}>
            <img src={FIGMA_ASSETS.life} alt="A FinVibe team member working" className={styles.image} />
          </div>

          <div className={styles.mindsGrid}>
            <div>
              <h3 className={styles.mindsTitle}>
                DIFFERENT MINDS.
                <br />
                <span className={styles.lime}>ONE DIRECTION.</span>
              </h3>
              <span className={styles.mindsRule} aria-hidden="true" />
            </div>
            <p>
              We believe great things happen when different perspectives come together. From technology
              and trading to marketing, sales and operations, every person at FinVibe plays a role in
              shaping what&apos;s next.
            </p>
            <p className={styles.mindsClosing}>
              We don&apos;t just build platforms.
              <br />
              <strong>We build possibilities.</strong>
            </p>
          </div>
        </section>

        <section className={`${styles.beliefs} ${styles.container}`} id="what-we-believe">
          <h2 className={styles.sectionLabel}>WHAT WE BELIEVE</h2>
          <div className={styles.beliefsLayout}>
            <div className={styles.beliefsVisual}>
              <img src={FIGMA_ASSETS.beliefs} alt="FinVibe colleagues collaborating" className={styles.image} />
            </div>

            <div className={styles.beliefsGrid}>
              {beliefs.map((item, index) => (
                <article key={item.title} className={styles.beliefCard}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  {index === 2 ? <span className={styles.gridBreak} aria-hidden="true" /> : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.cta} id="careers-cta">
          <div className={styles.ctaPattern} aria-hidden="true" />
          <div className={`${styles.ctaInner} ${styles.container}`}>
            <div className={styles.ctaTitleWrap}>
              <span className={styles.heroRule} aria-hidden="true" />
              <h2 className={styles.ctaTitle}>
                YOUR NEXT CHAPTER
                <br />
                COULD START AT FINVIBE.
              </h2>
            </div>

            <div className={styles.ctaActions}>
              <a href="#career-top" className={styles.darkButton}>
                VIEW OPEN POSITIONS <span aria-hidden="true">→</span>
              </a>
              <a href="/contact" className={styles.lightButton}>
                SEND US YOUR CV <span aria-hidden="true">→</span>
              </a>
              <p>
                Don&apos;t see the right role?
                <br />
                <strong>We&apos;re always interested in exceptional people.</strong>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
