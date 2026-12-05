 "use client";

import { FormEvent, useState } from "react";

export default function JoinPage() {
  const [state, setState] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [message, setMessage] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending"); setMessage("");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/join", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "تعذّر إرسال الطلب.");
      setState("success"); setMessage(data.message); e.currentTarget.reset();
    } catch (err) { setState("error"); setMessage(err instanceof Error ? err.message : "حدث خطأ غير متوقع."); }
  }
  return <div className="form-page"><div className="form-intro"><div className="section-kicker">JOIN THE INITIATIVE / الانضمام</div><h1>كل أثر كبير<br /><span>يبدأ بخطوة.</span></h1><p>إذا كنت تؤمن بالتعلّم والمبادرة والعمل الجماعي، يسعدنا التعرف عليك. أرسل طلبك وسيتواصل الفريق مع المتقدمين الذين يتم اختيارهم للمرحلة التالية.</p><div className="form-note">01 — لا يشترط أن تمتلك خبرة سابقة.<br/>02 — نبحث عن الالتزام والرغبة في التعلّم.<br/>03 — سيتم التواصل مع المتقدمين المقبولين مبدئيًا.</div></div>
    <form className="application-form" onSubmit={submit}>
      <div className="form-heading"><span>ERTH / APPLICATION</span><span>01 — 06</span></div>
      <label>الاسم الكامل<input name="fullName" required minLength={2} maxLength={100} placeholder="اكتب اسمك" /></label>
      <div className="form-two"><label>البريد الإلكتروني<input name="email" type="email" required maxLength={254} placeholder="name@example.com" /></label><label>رقم التواصل<input name="phone" required maxLength={30} placeholder="+966 ..." /></label></div>
      <div className="form-two"><label>المدينة<input name="city" required maxLength={80} placeholder="مدينتك" /></label><label>المسار المفضّل<select name="track" required defaultValue=""><option value="" disabled>اختر المسار</option><option>الأكاديمي</option><option>المجتمعي</option><option>كلاهما</option></select></label></div>
      <label>لماذا ترغب بالانضمام إلى إرث؟<textarea name="motivation" required minLength={20} maxLength={1500} rows={5} placeholder="شاركنا دوافعك وما الذي تطمح إلى تقديمه..." /></label>
      <label className="consent"><input name="consent" type="checkbox" value="yes" required /> أوافق على استخدام بياناتي للتواصل بشأن طلب الانضمام وفق سياسة الخصوصية.</label>
      <input name="website" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="button button-dark submit-button" disabled={state==="sending"}>{state==="sending" ? "جارٍ الإرسال..." : "إرسال طلب الانضمام ↗"}</button>
      {message && <p className={state==="success" ? "form-message success" : "form-message error"} role="status">{message}</p>}
      <small className="form-footnote">لا ترسل معلومات حساسة. ستُستخدم البيانات لغرض مراجعة طلب الانضمام والتواصل معك فقط بعد تفعيل قاعدة البيانات.</small>
    </form>
  </div>;
}
