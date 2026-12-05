import Link from "next/link";
import { notFound } from "next/navigation";
import { principles, projects, tracks } from "@/lib/content";

const pages: Record<string, { eyebrow: string; title: string; lead: string }> = {
  about: { eyebrow: "ABOUT ERTH / عن المبادرة", title: "نؤمن أن لكل فكرة فرصة لتصنع فرقًا.", lead: "إرث مبادرة شبابية مستقلة، تسعى إلى بناء مجتمع يتعلّم ويتعاون ويبادر. نوفّر مساحة منظّمة للأفكار والطاقات كي تتحول إلى تجارب ومشاريع ذات أثر." },
  tracks: { eyebrow: "OUR TRACKS / المسارات", title: "مساحات مختلفة، ووجهة مشتركة.", lead: "تعمل إرث عبر مسارين متكاملين: أكاديمي يوسّع المعرفة والمهارات، ومجتمعي يحوّل المبادرة إلى مشاركة وأثر." },
  projects: { eyebrow: "INITIATIVES / المبادرات", title: "الأفكار الجيدة تستحق أن ترى النور.", lead: "هنا نعرض المبادرات والبرامج التي تعمل عليها إرث. نوضح حالة كل مبادرة بشفافية، ولا ننشر إنجازات أو شراكات غير معتمدة." },
  team: { eyebrow: "OUR PEOPLE / الفريق", title: "الأثر يصنعه أشخاص يؤمنون به.", lead: "يتكوّن مجتمع إرث من أشخاص يجمعهم الفضول وروح المبادرة والرغبة في التعلّم والعمل المشترك. ستُعرض الملفات التعريفية بعد اعتمادها." }
};

export function generateStaticParams() { return Object.keys(pages).map(section => ({ section })); }

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = pages[section];
  if (!page) notFound();
  return <div className="inner-page">
    <section className="inner-hero"><div className="section-kicker">{page.eyebrow}</div><h1>{page.title}</h1><p>{page.lead}</p></section>
    {section === "about" && <section className="section inner-content"><h2>ما الذي يقودنا؟</h2><div className="principle-grid">{principles.map(([n,t,d]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div><div className="statement"><strong>رؤيتنا</strong><p>مجتمع شبابي مبادر، يتشارك المعرفة ويحوّل الإمكانات إلى أثر إيجابي مستدام.</p></div></section>}
    {section === "tracks" && <section className="section inner-content"><div className="track-grid">{tracks.map(t => <article className={`track-card ${t.tone}`} key={t.number}><div className="card-top"><span>{t.number}</span><span>{t.english}</span></div><div><h3>{t.title}</h3><p>{t.description}</p></div><div className="tag-row">{t.tags.map(x => <span key={x}>{x}</span>)}</div></article>)}</div></section>}
    {section === "projects" && <section className="section inner-content"><div className="project-list">{projects.map((p,i) => <article className="project-row" key={p.title}><span className="project-index">0{i+1}</span><div><small>{p.category}</small><h3>{p.title}</h3><p>{p.description}</p></div><span className="status">{p.status}</span></article>)}</div></section>}
    {section === "team" && <section className="section inner-content"><div className="empty-state"><span>ERTH / PEOPLE</span><h2>نجهّز مساحة<br />لأصحاب الأثر.</h2><p>سيتم نشر أعضاء الفريق بعد اعتماد ملفاتهم وموافقتهم على الظهور.</p></div></section>}
    <section className="join-banner"><div><div className="section-kicker">BE PART OF ERTH</div><h2>ابدأ <span>من هنا.</span></h2><p>ساهم بوقتك وفكرتك ومهاراتك.</p></div><Link href="/join" className="button button-dark">انضم إلى إرث ↗</Link></section>
  </div>;
}
