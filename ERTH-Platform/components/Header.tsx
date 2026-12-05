 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="ERTH الصفحة الرئيسية">
          <span className="brand-mark">E</span>
          <span className="brand-name">ERTH<span>إرث</span></span>
        </Link>
        <button className="menu-toggle" aria-label="فتح القائمة" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span></span><span></span>
        </button>
        <nav className={open ? "nav-links open" : "nav-links"} aria-label="التنقل الرئيسي">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
              className={pathname === item.href ? "nav-link active" : "nav-link"}>{item.label}</Link>
          ))}
          <Link href="/join" className="nav-cta" onClick={() => setOpen(false)}>انضم إلى إرث <span>↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
