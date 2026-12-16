import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, PHONE, EMAIL } from "./lib/content";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: process.env.VERCEL_ENV === "preview" ? { index:false, follow:false } : { index:true, follow:true },
  title:{default:"InnovClean Services | Commercial Cleaning in London",template:"%s | InnovClean Services"},
  description:"Family-owned commercial cleaning company in London. Tailored office cleaning, housekeeping and specialist cleaning services.",
  openGraph:{type:"website",locale:"en_GB",siteName:"InnovClean Services",title:"InnovClean Services | Commercial Cleaning in London",description:"Professional commercial cleaning shaped around your workplace, your people and your standards.",url:SITE_URL},
};
const nav=[{href:"/",label:"Home"},{href:"/about",label:"About"},{href:"/services",label:"Services"},{href:"/contact",label:"Contact"}];
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
 return <html lang="en-GB"><body>
  <a href="#main" className="skip-link">Skip to content</a>
  <header className="site-header"><div className="shell header-inner"><Link href="/" className="header-brand" aria-label="InnovClean home"><img src="/brand/logo-250x100-para-fundo-claro.png" alt="InnovClean Services Ltd" width="250" height="100"/></Link>
    <nav className="desktop-nav" aria-label="Primary navigation">{nav.map(n=><Link href={n.href} key={n.href}>{n.label}</Link>)}<Link className="header-cta" href="/contact">Request a quote</Link></nav>
    <details className="mobile-nav"><summary aria-label="Open navigation">Menu ☰</summary><nav className="mobile-nav-panel" aria-label="Primary mobile navigation">{nav.map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/contact">Request a quote</Link></nav></details>
  </div></header>
  <main id="main">{children}</main>
  <footer className="site-footer"><div className="shell footer-grid">
    <div><Link href="/" aria-label="InnovClean home" className="footer-brand"><img src="/brand/logo-250x100-para-fundo-escuro.png" alt="InnovClean Services Ltd" width="250" height="100"/></Link><p>Family-owned commercial cleaning services across London and surrounding areas.</p></div>
    <div><p className="footer-label">Explore</p>{nav.map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/privacy">Privacy</Link></div>
    <div><p className="footer-label">Contact</p><a href="tel:+447759055926">{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><p>London · United Kingdom</p></div>
  </div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} InnovClean Services Ltd.</span><span>Website by <a href="https://ichthusmkt.com.br/en" rel="nofollow noopener" target="_blank">Ichthus Marketing</a></span></div></footer>
 </body></html>;
}
