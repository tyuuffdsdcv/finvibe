'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './partner-portal.module.css'

function Icon({ type }: { type: 'mail' | 'lock' | 'eye' | 'arrow' }) {
  const paths = {
    mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="m5 7 7 5 7-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></>,
    lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></>,
    eye: <><path d="M2.9 12c0-2 3.7-7.3 9.1-7.3s9.1 5.3 9.1 7.3-3.7 7.3-9.1 7.3S2.9 14 2.9 12Z" fill="none" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="12" r="2.7" fill="none" stroke="currentColor" strokeWidth="1.7"/></>,
    arrow: <><path d="M5 12h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="m13 7 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>
}

function MarketArt() {
  return <div className={styles.art} aria-hidden="true">
    <div className={styles.globe}><span /></div>
    <svg className={styles.chart} viewBox="0 0 700 360" preserveAspectRatio="none"><path d="M0 270C70 250 110 285 165 235S245 182 295 214s67-40 112-20 69 54 108 24 65-84 120-76 52-28 100-82" /></svg>
    <div className={styles.candles}>{Array.from({ length: 17 }, (_, i) => <i key={i} style={{ height: `${30 + i * 7}px` }} />)}</div>
  </div>
}

export default function PartnerPortalLogin() {
  const [showPassword, setShowPassword] = useState(false)

  return <main className={styles.page}>
    <header className={styles.header}>
      <a href="/" aria-label="FinVibe Capital home"><Image src="/logo/Logo _Acid Green.svg" alt="FinVibe Capital" width={200} height={65} priority className={styles.logo} /></a>
      <span className={styles.language}>🇬🇧 <span>EN</span>⌄</span>
    </header>
    <section className={styles.content}>
      <MarketArt />
      <div className={styles.card}>
        <div className={styles.cardInner}>
          <p className={styles.eyebrow}>PARTNER PORTAL</p>
          <h1>Welcome <span>back!</span></h1>
          <p className={styles.intro}>Please login to your finvibescapital partner portal.</p>
          <form className={styles.form}>
            <label htmlFor="partner-email">Email</label>
            <div className={styles.inputWrap}><Icon type="mail" /><input id="partner-email" name="email" type="email" placeholder="Enter your email" autoComplete="email" /></div>
            <label htmlFor="partner-password">Password</label>
            <div className={styles.inputWrap}><Icon type="lock" /><input id="partner-password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" autoComplete="current-password" /><button type="button" className={styles.iconButton} onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'}><Icon type="eye" /></button></div>
            <div className={styles.formMeta}><a href="https://my.finvibescapital.com/login">Forgot your password?</a></div>
            <button type="submit" className={styles.loginButton}>Login <Icon type="arrow" /></button>
          </form>
        </div>
      </div>
    </section>
  </main>
}
