import Link from "next/link";
import { principles, projects, tracks } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse" /> مبادرة شبابية مستقلة</div>
          <h1>نبني اليوم،<br /><em>لنترك أثرًا</em> لغدٍ أبعد.</h1>
          <p className="hero-copy">نؤمن أن بناء مجتمع أكثر إبداعًا يبدأ بأشخاص يؤمنون بالتعلّم والمبادرة وصناعة الأثر.</p>
          <div className="hero-actions">
            <Link href="/about" className="button button-light">اكتشف إرث <span>↗</span></Link>
            <Link href="/join" className="text-link">كن جزءًا من الحكاية <span>←</span></Link>
          </div>
          <div className="hero-foot"><span>01 / فكرة تتحول إلى أثر</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-orb" aria-hidden="true"><div className="orb-core" /><div className="orb-ring ring-a" /><div className="orb-ring ring-b" /><div className="orb-caption">IDEAS<br />IN MOTION</div></div>
      </section>

      <section className="section intro-section">
        <div className="section-kicker">01 — من نحن</div>
        <div className="intro-layout">
          <h2>الأثر لا يبدأ<br />بحجم الفكرة،<br /><span>بل بشجاعة البدء.</span></h2>
          <div className="intro-text"><p>ERTH مساحة ينطلق منها الشباب للتعلّم، والتعاون، وتحويل الاهتمامات إلى مبادرات ذات قيمة. نعمل على بناء مجتمع يشارك المعرفة ويصنع الفرص بدل انتظارها.</p><Link href="/about" className="arrow-link">اقرأ قصتنا <span>↗</span></Link></div>
        </div>
      </section>

      <section className="section tracks-section">
        <div className="section-heading"><div><div className="section-kicker">02 — مجالات العمل</div><h2>مساران، <span>أثر واحد.</span></h2></div><p>نفتح مساحات مختلفة للمشاركة، يجمعها هدف واحد: بناء أثر مستدام.</p></div>
        <div className="track-grid">
          {tracks.map((track) => <article className={`track-card ${track.tone}`} key={track.number}>
            <div className="card-top"><span>{track.number}</span><span>ERTH / TRACK</span></div>
            <div><div className="track-english">{track.english}</div><h3>{track.title}</h3><p>{track.description}</p></div>
            <div className="card-bottom"><div className="tag-row">{track.tags.map(t => <span key={t}>{t}</span>)}</div><Link href="/tracks" aria-label={`استكشف ${track.title}`}>↗</Link></div>
          </article>)}
        </div>
      </section>

      <section className="quote-band"><div className="quote-mark">“</div><p>نبني اليوم ما سيترك<br /><span>أثرًا غدًا.</span></p><small>OUR BELIEF / 2026</small></section>

      <section className="section projects-section">
        <div className="section-heading"><div><div className="section-kicker">03 — ما نعمل عليه</div><h2>أفكار في <span>طريقها للنور.</span></h2></div><Link href="/projects" className="arrow-link">استكشف المبادرات ↗</Link></div>
        <div className="project-list">{projects.map((project, i) => <article className="project-row" key={project.title}><span className="project-index">0{i+1}</span><div><small>{project.category}</small><h3>{project.title}</h3><p>{project.description}</p></div><span className="status">{project.status}</span></article>)}</div>
      </section>

      <section className="section principles-section">
        <div className="section-kicker">04 — ما نؤمن به</div><h2>قيم تقود <span>كل خطوة.</span></h2>
        <div className="principle-grid">{principles.map(([n, title, desc]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="join-banner"><div><div className="section-kicker">YOUR NEXT CHAPTER</div><h2>لديك فكرة؟<br /><span>مكانك بيننا.</span></h2><p>نبحث عن أشخاص لديهم فضول للتعلّم واستعداد للمبادرة والعمل مع الآخرين.</p></div><Link href="/join" className="button button-dark">قدّم طلب الانضمام <span>↗</span></Link></section>
    </>
  );
}
