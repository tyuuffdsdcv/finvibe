import { NextRequest, NextResponse } from 'next/server'
import { createHash, timingSafeEqual } from 'node:crypto'

/**
 * Scale CRM → Meta Conversions API bridge.
 *
 * Scale CRM calls this URL (webhooks) when a client registers, makes a
 * first-time deposit (FTD) or makes a deposit. We forward each one to Meta as
 * a server-side event, so Meta receives confirmed conversions even when the
 * visitor's browser blocks the pixel.
 *
 *   Registration       → CompleteRegistration
 *   First-time deposit → Purchase (with amount + currency)
 *   Deposit (repeat)   → Deposit  (custom event, so it doesn't inflate FTDs)
 *
 * Required environment variables (set in Vercel, never in code):
 *   META_CAPI_TOKEN       Conversions API access token from Events Manager
 *                         (META_CONVERSIONS_ACCESS_TOKEN is also accepted)
 *   CRM_WEBHOOK_SECRET    Shared secret; the webhook URL must include
 *                         ?key=<secret> (or send header x-webhook-secret)
 * Optional:
 *   META_PIXEL_ID         Defaults to the FinVibe pixel
 *   META_TEST_EVENT_CODE  Set while testing to see events in "Test events"
 */

export const runtime = 'nodejs'

const GRAPH_VERSION = 'v23.0'
const DEFAULT_PIXEL_ID = '2089752615000953'
const PORTAL_URL = 'https://my.finvibescapital.com'

type Json = Record<string, unknown>

// ---------- helpers ----------

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

function sha256(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

/** Flatten nested payloads into lower-cased "path" → value pairs. */
function flatten(obj: unknown, prefix = '', out: Record<string, unknown> = {}) {
  if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
    for (const [k, v] of Object.entries(obj as Json)) {
      flatten(v, prefix ? `${prefix}.${k}` : k, out)
    }
  } else {
    out[prefix.toLowerCase()] = obj
  }
  return out
}

/** First non-empty value whose key (last path segment) matches one of `names`. */
function pick(flat: Record<string, unknown>, names: string[]): string | undefined {
  for (const name of names) {
    for (const [path, value] of Object.entries(flat)) {
      const key = path.split('.').pop()!.replace(/[_\-\s]/g, '')
      if (key === name && value !== null && value !== undefined && String(value).trim() !== '') {
        return String(value).trim()
      }
    }
  }
  return undefined
}

type Kind = 'registration' | 'ftd' | 'deposit'

function classify(flat: Record<string, unknown>): Kind | null {
  const type = (
    pick(flat, ['event', 'eventtype', 'eventname', 'type', 'action', 'trigger', 'webhooktype', 'topic']) ?? ''
  ).toLowerCase()
  const isFtdFlag = ['1', 'true', 'yes'].includes(
    (pick(flat, ['isftd', 'ftd', 'firstdeposit', 'isfirstdeposit']) ?? '').toLowerCase(),
  )
  if (/regist|signup|sign_up|newclient|lead/.test(type)) return 'registration'
  if (/ftd|first.?time.?deposit|first.?deposit/.test(type)) return 'ftd'
  if (/deposit/.test(type)) return isFtdFlag ? 'ftd' : 'deposit'
  return null
}

// ---------- handler ----------

export async function POST(req: NextRequest) {
  const secret = process.env.CRM_WEBHOOK_SECRET
  const token = process.env.META_CAPI_TOKEN ?? process.env.META_CONVERSIONS_ACCESS_TOKEN
  if (!secret || !token) {
    console.error('[crm-webhook] Missing CRM_WEBHOOK_SECRET or Meta access token')
    return NextResponse.json({ error: 'Not configured' }, { status: 500 })
  }

  const provided = req.nextUrl.searchParams.get('key') ?? req.headers.get('x-webhook-secret') ?? ''
  if (!safeEqual(provided, secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Accept JSON or form-encoded bodies.
  let body: unknown
  const contentType = req.headers.get('content-type') ?? ''
  try {
    if (contentType.includes('application/json')) {
      body = await req.json()
    } else {
      const text = await req.text()
      try {
        body = JSON.parse(text)
      } catch {
        body = Object.fromEntries(new URLSearchParams(text))
      }
    }
  } catch {
    return NextResponse.json({ error: 'Invalid body' }, { status: 400 })
  }

  const flat = flatten(body)
  const kind = classify(flat)

  // Log the payload *shape* only (no personal data) so the mapping can be tuned.
  console.log('[crm-webhook] received', { kind, keys: Object.keys(flat) })

  if (!kind) {
    // Unknown event: acknowledge so the CRM doesn't retry, but don't forward.
    return NextResponse.json({ ok: true, forwarded: false, reason: 'unrecognised event' })
  }

  const email = pick(flat, ['email', 'emailaddress', 'clientemail'])?.toLowerCase()
  const phone = pick(flat, ['phone', 'phonenumber', 'mobile', 'mobilephone', 'telephone'])?.replace(/\D/g, '')
  const firstName = pick(flat, ['firstname', 'fname', 'givenname'])?.toLowerCase()
  const lastName = pick(flat, ['lastname', 'lname', 'surname', 'familyname'])?.toLowerCase()
  const country = pick(flat, ['countrycode', 'countryiso', 'country'])?.toLowerCase()
  const clientId = pick(flat, ['clientid', 'customerid', 'userid', 'accountid', 'leadid', 'id'])
  const depositId = pick(flat, ['depositid', 'transactionid', 'paymentid', 'txid'])
  const amount = Number(pick(flat, ['amount', 'depositamount', 'value', 'usdamount']) ?? NaN)
  const currency = (pick(flat, ['currency', 'currencycode', 'basecurrency']) ?? 'USD').toUpperCase()
  const ip = pick(flat, ['ip', 'ipaddress', 'clientip'])
  const userAgent = pick(flat, ['useragent', 'browser'])

  const userData: Json = {}
  if (email) userData.em = [sha256(email)]
  if (phone) userData.ph = [sha256(phone)]
  if (firstName) userData.fn = [sha256(firstName)]
  if (lastName) userData.ln = [sha256(lastName)]
  if (country && country.length === 2) userData.country = [sha256(country)]
  if (clientId) userData.external_id = [sha256(clientId)]
  if (ip) userData.client_ip_address = ip
  if (userAgent) userData.client_user_agent = userAgent

  if (!userData.em && !userData.ph && !userData.external_id) {
    console.warn('[crm-webhook] no customer identifiers in payload; skipping')
    return NextResponse.json({ ok: true, forwarded: false, reason: 'no identifiers' })
  }

  const eventName = kind === 'registration' ? 'CompleteRegistration' : kind === 'ftd' ? 'Purchase' : 'Deposit'
  const event: Json = {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    action_source: 'website',
    event_source_url: kind === 'registration' ? `${PORTAL_URL}/register` : PORTAL_URL,
    // Same id as the browser event (if any) so Meta de-duplicates the two.
    event_id: `${eventName}-${depositId ?? clientId ?? sha256(email ?? phone ?? '')}`,
    user_data: userData,
  }
  if (kind !== 'registration' && Number.isFinite(amount)) {
    event.custom_data = { value: amount, currency }
  }

  const pixelId = process.env.META_PIXEL_ID ?? DEFAULT_PIXEL_ID
  const payload: Json = { data: [event] }
  if (process.env.META_TEST_EVENT_CODE) payload.test_event_code = process.env.META_TEST_EVENT_CODE

  const res = await fetch(
    `https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) },
  )
  const result = await res.json().catch(() => ({}))
  if (!res.ok) {
    console.error('[crm-webhook] Meta error', res.status, result)
    // 502 lets the CRM retry later.
    return NextResponse.json({ ok: false, error: 'Meta rejected the event' }, { status: 502 })
  }

  console.log('[crm-webhook] sent', { eventName, events_received: (result as Json).events_received })
  return NextResponse.json({ ok: true, forwarded: true, event: eventName })
}
