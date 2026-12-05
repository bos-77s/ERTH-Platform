 "use client";

import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [status,setStatus] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus("جارٍ الإرسال...");
    const form = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(form.entries()))});
      const data = await r.json(); if(!r.ok) throw new Error(data.error);
      setStatus(data.message); e.currentTarget.reset();
    } catch(err) { setStatus(err instanceof Error ? err.message : "تعذّر الإرسال."); }
  }
  return <div className="form-page contact-page"><div className="form-intro"><div className="section-kicker">CONTACT / تواصل</div><h1>لنتحدث عن<br /><span>فكرة تستحق.</span></h1><p>للاستفسارات العامة أو فرص التعاون والشراكات، اترك لنا رسالة وسنعود إليك عند تفعيل استقبال الرسائل.</p><a className="email-link" href="mailto:infor.erth@gmail.com">infor.erth@gmail.com ↗</a></div>
  <form className="application-form" onSubmit={submit}><div className="form-heading"><span>ERTH / MESSAGE</span><span>01 — 04</span></div><label>الاسم<input name="name" required maxLength={100}/></label><label>البريد الإلكتروني<input name="email" type="email" required maxLength={254}/></label><label>موضوع الرسالة<input name="subject" required maxLength={160}/></label><label>رسالتك<textarea name="message" required minLength={10} maxLength={2000} rows={5}/></label><label className="consent"><input type="checkbox" name="consent" value="yes" required/> أوافق على استخدام بياناتي للرد على رسالتي.</label><input name="website" className="honeypot" tabIndex={-1} autoComplete="off"/><button className="button button-dark submit-button">إرسال الرسالة ↗</button>{status && <p className="form-message" role="status">{status}</p>}</form></div>;
}
