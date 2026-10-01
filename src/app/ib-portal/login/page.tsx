'use client'

import { FormEvent, useState } from 'react'
import styles from './login.module.css'

function Eye({ hidden }: { hidden: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {hidden ? (
        <path d="m4 4 16 16M9.9 7.2C7 8.6 4.7 12 4.7 12S7.8 17.5 12 17.5c1.2 0 2.4-.2 3.5-.7M10.6 10.6a2 2 0 0 0 2.8 2.8M14.1 8.2A8 8 0 0 1 19.3 12s-1.1 2-3.2 3.5" />
      ) : (
        <>
          <path d="M2.5 12S6.5 5.2 12 5.2 21.5 12 21.5 12 17.5 18.8 12 18.8 2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.5" />
        </>
      )}
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.2" y="5.2" width="17.6" height="13.6" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export default function IBPortalLoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className={styles.page}>
      <div className={styles.background} aria-hidden="true" />

      <header className={styles.brandBar}>
        <img
          src="/logo/Logo _Acid Green.svg"
          alt="FinVibe"
          className={styles.brand}
        />
        <div className={styles.language} aria-label="Language: English">
          <span>🇬🇧</span>
          <span>EN</span>
          <span className={styles.chevron}>⌄</span>
        </div>
      </header>

      <div className={styles.rule} aria-hidden="true" />

      <section className={styles.center} aria-labelledby="login-title">
        <div className={styles.card}>
          <p className={styles.eyebrow}>PARTNER PORTAL</p>

          <h1 id="login-title">
            <strong>Welcome back</strong> <span>to</span>
            <br />
            <strong>finvibescapital</strong> <span>Partners Portal</span>
          </h1>

          <form onSubmit={submit} className={styles.form}>
            <label className={styles.field}>
              <span>Email</span>
              <div className={styles.control}>
                <MailIcon />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </div>
            </label>

            <label className={styles.field}>
              <span>Password</span>
              <div className={styles.control}>
                <LockIcon />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Eye hidden={showPassword} />
                </button>
              </div>
            </label>

            <div className={styles.forgotRow}>
              <a href="/ib-portal/forgot-password">Forgot your password?</a>
            </div>

            <button className={styles.submit} type="submit">
              <span>Login</span>
              <span className={styles.arrow}>→</span>
            </button>

            {submitted && (
              <p className={styles.status}>
                Login form is ready for portal integration.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  )
}
