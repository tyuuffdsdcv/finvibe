import Image from 'next/image'
import { CAMPAIGN } from '@/data/campaign'
import s from './Hero.module.css'

/**
 * Home hero: the two offers as two poster-sized figures, navy against lime, with
 * the chrome FinVibe key standing across the join.
 *
 * Figures use DM Sans: Syne's numerals are old-style, so its zeros sit at
 * x-height and "1:500" would lose its shape at this size.
 */
const FIGURE =
  'block font-body font-medium leading-[0.95] tracking-[-0.05em] text-[clamp(6rem,28vw,15rem)] lg:text-[clamp(8rem,14vw,15rem)]'
const LABEL = 'font-heading font-semibold leading-tight text-[clamp(1.75rem,3vw,2.75rem)]'
const BUTTON =
  'inline-flex items-center justify-center whitespace-nowrap border-2 border-lime px-8 xl:px-11 py-5 font-heading text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime'

export default function Hero() {
  return (
    <section data-home-hero className="flex min-h-[max(100svh,720px)] w-full flex-col overflow-hidden bg-navy">
      <h1 className="sr-only">
        Swap-free trading accounts with leverage up to {CAMPAIGN.leverageLabel}
      </h1>

      <div className="relative grid flex-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 pb-12 pt-[130px] md:px-12 lg:pb-10 lg:pl-[max(6rem,calc((100vw-1440px)/2+6rem))] lg:pr-0">
          <div className={s.rise}>
            <p className={`${LABEL} text-white`}>Swap-Free</p>
            <p className={`${FIGURE} mt-3 text-lime`}>0</p>
            <p className="mt-3 max-w-[10rem] text-base leading-snug text-white/80 md:max-w-[14rem] md:text-lg">
              overnight swap charges on eligible accounts
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-lime px-6 py-12 text-navy md:px-12 lg:pb-10 lg:pl-[7vw] lg:pr-6 lg:pt-[130px]">
          <div className={s.rise} style={{ animationDelay: '.12s' }}>
            <p className={LABEL}>Better Leverage</p>
            <p className={`${FIGURE} mt-3`}>{CAMPAIGN.leverageLabel}</p>
            <p className="mt-3 max-w-[18rem] text-base font-normal leading-snug md:text-lg">
              maximum leverage across forex, metals, indices and more
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute right-[-8%] top-[96px] w-[62vw] md:w-[44vw] lg:left-[45%] lg:right-auto lg:top-[calc(50%+45px)] lg:w-[min(34vw,72svh)] lg:-translate-x-1/2 lg:-translate-y-1/2">
          <Image
            src="/images/finvibe-mark-coin.webp"
            alt=""
            width={2048}
            height={2048}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 34vw, 62vw"
            className={`${s.hover} h-auto w-full`}
          />
        </div>
      </div>

      <div className="border-t border-white/15 bg-navy">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-8 md:px-12 lg:flex-row lg:items-end lg:justify-between lg:px-24 xl:items-center">
          <div>
            <p className="font-heading text-xl font-semibold text-white md:text-2xl">
              Unlock both with one account.
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/65">{CAMPAIGN.note}</p>
          </div>
          {/* lg+: leave the same 16px gap before the fixed "Talk to an expert"
              launcher (220px wide, 36px from the right; see globals.css). The
              offset shrinks to 0 once the centred layout clears it by itself. */}
          <div className="flex shrink-0 flex-col gap-4 sm:flex-row lg:mr-[max(0px,min(176px,calc(896px-50vw)))]">
            <a href={CAMPAIGN.liveUrl} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-lime text-navy hover:border-white hover:bg-white`}>
              {CAMPAIGN.liveLabel}
            </a>
            <a href={CAMPAIGN.demoUrl} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-navy text-white hover:bg-lime hover:text-navy`}>
              {CAMPAIGN.demoLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
