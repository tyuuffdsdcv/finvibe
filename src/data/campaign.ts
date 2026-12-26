import { ACCOUNT_URLS } from '@/lib/navigation'

/**
 * Swap-free / leverage campaign: the only file to edit for figures and links.
 *
 * TODO(client): confirm
 *  - `liveUrl` / `demoUrl`: both open the current portal registration until the
 *    new CRM addresses are supplied.
 *  - `maxLeverage`: 1:500 is what the site publishes today.
 *  - Swap-free terms: `text.json` says "Free For 14 Days" on Standard Islamic,
 *    `faqs.ts` says "swap-free" with no limit.
 */
const maxLeverage = 500

export const CAMPAIGN = {
  leverageLabel: `1:${maxLeverage}`,
  liveLabel: 'Open Live Account',
  liveUrl: ACCOUNT_URLS.register as string,
  demoLabel: 'Try Free Demo',
  demoUrl: ACCOUNT_URLS.register as string,
  note: 'Swap-free terms vary by account type. Leverage magnifies both profits and losses.',
}
