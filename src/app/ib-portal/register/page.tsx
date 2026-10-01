'use client'

import { FormEvent, useState } from 'react'
import styles from './register.module.css'

function Chevron(){return <svg viewBox="0 0 12 8" aria-hidden="true"><path d="m2 2 4 4 4-4"/></svg>}
function Eye({hidden}:{hidden:boolean}){return <svg viewBox="0 0 24 24" aria-hidden="true">{hidden?<path d="m4 4 16 16M9.9 7.2C7 8.6 4.7 12 4.7 12S7.8 17.5 12 17.5c1.2 0 2.4-.2 3.5-.7M10.6 10.6a2 2 0 0 0 2.8 2.8M14.1 8.2A8 8 0 0 1 19.3 12s-1.1 2-3.2 3.5"/>:<><path d="M2.5 12S6.5 5.2 12 5.2 21.5 12 21.5 12 17.5 18.8 12 18.8 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.5"/></>}</svg>}

export default function PartnerRegisterPage(){
 const [showPassword,setShowPassword]=useState(false),[showConfirm,setShowConfirm]=useState(false),[submitted,setSubmitted]=useState(false)
 const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();setSubmitted(true)}
 return <main className={styles.page}>
  <div className={styles.background} aria-hidden="true"/>
  <div className={styles.brandBar}>
   <img src="/logo/Logo _Acid Green.svg" alt="FinVibe" className={styles.brand}/>
   <div className={styles.language}><span>🇬🇧</span><span>EN</span><Chevron/></div>
  </div>
  <div className={styles.rule}/>
  <section className={styles.center} aria-labelledby="registration-title">
   <div className={styles.card}>
    <img src="/logo/Logo _Acid Green.svg" alt="FinVibe" className={styles.cardLogo}/>
    <h1 id="registration-title"><strong>Registration.</strong> <span>Use form below</span></h1>
    <p className={styles.sub}>Please fill in your details to create your partner account.</p>
    <div className={styles.progress} aria-label="Registration step 1 of 3">
      <span className={styles.dot + ' ' + styles.activeDot}>1</span>
      <span className={styles.line + ' ' + styles.activeLine}></span>
      <span className={styles.dot}>2</span>
      <span className={styles.line}></span>
      <span className={styles.dot}>3</span>
    </div>
    {!submitted ? (
     <>
      <h2>Account Setup</h2>
      <form onSubmit={submit} className={styles.form}>
       <div className={styles.two}><input placeholder="First Name *" required/><input placeholder="Last Name *" required/></div>
       <div className={styles.control}><input type={showPassword?'text':'password'} placeholder="Password *" required/><button type="button" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password"><Eye hidden={!showPassword}/></button></div>
       <div className={styles.control}><input type={showConfirm?'text':'password'} placeholder="Password Confirmation *" required/><button type="button" onClick={()=>setShowConfirm(!showConfirm)} aria-label="Toggle password confirmation"><Eye hidden={!showConfirm}/></button></div>
       <div className={styles.select}><select defaultValue="MetaTrader 5"><option>MetaTrader 5</option><option>WebTrader</option></select><Chevron/></div>
       <div className={styles.select}><select defaultValue="USD" aria-label="Currency"><option>USD</option></select><Chevron/></div>
       <div className={styles.dob}><span>Date Of Birth *</span><div className={styles.select}><select defaultValue=""><option value="">Year</option>{Array.from({length:70},(_,i)=><option key={i}>{2025-i}</option>)}</select><Chevron/></div><div className={styles.select}><select defaultValue=""><option value="">Month</option>{Array.from({length:12},(_,i)=><option key={i}>{String(i+1).padStart(2,'0')}</option>)}</select><Chevron/></div><div className={styles.select}><select defaultValue=""><option value="">Day</option>{Array.from({length:31},(_,i)=><option key={i}>{String(i+1).padStart(2,'0')}</option>)}</select><Chevron/></div></div>
       <input type="email" placeholder="Email *" required/>
       <div className={styles.action}><button type="submit">Next <span>→</span></button></div>
       <p className={styles.login}>Already have an account? <strong>Login.</strong></p>
      </form>
     </>
    ) : (
     <div className={styles.success} role="status" aria-live="polite">
      <div className={styles.successIcon} aria-hidden="true">
       <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20"/><path d="m15 24 6 6 12-13"/></svg>
      </div>
      <h2>Thank you!</h2>
      <p>Your request has been submitted successfully.</p>
      <span>Our team will review your details and get back to you shortly.</span>
     </div>
    )}   </div>
  </section>
 </main>
}