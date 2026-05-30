import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { firstName, lastName, email, phone, country, accountType, elapsed, honey } = body as {
    firstName: string
    lastName: string
    email: string
    phone: string
    country: string
    accountType: 'real' | 'demo'
    elapsed: number
    honey: string
  }

  if (honey) return NextResponse.json({ ok: true })

  if (typeof elapsed === 'number' && elapsed < 3000) {
    return NextResponse.json(
      { error: 'Submission too fast. Please take a moment to fill the form.' },
      { status: 400 }
    )
  }

  if (!firstName?.trim() || !email?.trim()) {
    return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 })
  }

  const toEmail = process.env.CONTACT_TO_EMAIL
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'

  if (!toEmail) {
    console.error('CONTACT_TO_EMAIL env variable is not set.')
    return NextResponse.json({ error: 'Server configuration error.' }, { status: 500 })
  }

  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim()
  const typeLabel = accountType === 'real' ? 'Real Account' : 'Demo Account'

  try {
    await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email.trim(),
      subject: `New ${typeLabel} Registration — ${fullName}`,
      html: buildRegisterEmail({ fullName, email, phone, country, accountType, typeLabel }),
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Resend error:', err)
    return NextResponse.json(
      { error: 'Failed to send. Please try again later.' },
      { status: 500 }
    )
  }
}

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function row(label: string, value: string): string {
  return `
    <tr>
      <td style="width:130px;padding:10px 14px;border:1px solid #1a3a1a;background:#0d2b0d;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#ceff00;">
        ${label}
      </td>
      <td style="padding:10px 14px;border:1px solid #1a3a1a;font-size:14px;color:#d1d5db;">
        ${value}
      </td>
    </tr>
  `
}

function buildRegisterEmail({
  fullName,
  email,
  phone,
  country,
  accountType,
  typeLabel,
}: {
  fullName: string
  email: string
  phone: string
  country: string
  accountType: 'real' | 'demo'
  typeLabel: string
}): string {
  const badgeColor = accountType === 'real' ? '#ceff00' : '#6b7280'
  const badgeBg = accountType === 'real' ? '#0d2b0d' : '#111827'

  return `
  <!DOCTYPE html>
  <html lang="en">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
  <body style="margin:0;padding:24px;background:#060e1a;font-family:Arial,Helvetica,sans-serif;color:#d1d5db;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:0 auto;border-collapse:collapse;">

      <!-- Header -->
      <tr>
        <td style="padding:24px 28px;background:#000d38;border-bottom:2px solid #ceff00;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            <tr>
              <td valign="middle">
                <span style="font-size:20px;font-weight:900;letter-spacing:0.05em;color:#ceff00;text-transform:uppercase;">FinVibe Capital</span>
              </td>
              <td valign="middle" align="right">
                <span style="display:inline-block;padding:4px 12px;background:${badgeBg};border:1px solid ${badgeColor};font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${badgeColor};">
                  ${esc(typeLabel)}
                </span>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Body -->
      <tr>
        <td style="padding:28px;background:#0a1628;border:1px solid #1e3a5f;border-top:none;">
          <h2 style="margin:0 0 6px 0;font-size:22px;color:#ffffff;font-weight:700;">New Account Registration</h2>
          <p style="margin:0 0 24px 0;font-size:13px;color:#6b7280;">
            A new ${esc(typeLabel.toLowerCase())} registration was submitted on finvibescapital.com.
          </p>

          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            ${row('Name', esc(fullName))}
            ${row('Email', `<a href="mailto:${esc(email)}" style="color:#ceff00;text-decoration:none;">${esc(email)}</a>`)}
            ${row('Phone', esc(phone || '—'))}
            ${row('Country', esc(country || '—'))}
            ${row('Account Type', `<strong style="color:${badgeColor};">${esc(typeLabel)}</strong>`)}
          </table>

          <p style="margin:20px 0 0 0;padding-top:16px;border-top:1px solid #1e3a5f;font-size:12px;color:#6b7280;">
            Reply directly to this email to follow up with ${esc(fullName)}.
          </p>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding:14px 28px;background:#000d38;border-top:1px solid #1e3a5f;">
          <p style="margin:0;font-size:11px;color:#374151;letter-spacing:0.05em;">
            &copy; ${new Date().getFullYear()} FinVibe Capital &nbsp;&middot;&nbsp; finvibescapital.com
          </p>
        </td>
      </tr>

    </table>
  </body>
  </html>
  `
}
