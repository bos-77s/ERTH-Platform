import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="footer-brand">ERTH<span>إرث</span></Link>
          <p>نبني اليوم ما سيترك أثرًا غدًا.</p>
        </div>
        <div className="footer-links">
          <Link href="/about">عن إرث</Link><Link href="/tracks">المسارات</Link>
          <Link href="/join">الانضمام</Link><Link href="/privacy">الخصوصية</Link>
          <a href="mailto:infor.erth@gmail.com">البريد الإلكتروني</a>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} ERTH Initiative</span><span>صُنع بفكرة تؤمن بالأثر.</span></div>
    </footer>
  );
}
