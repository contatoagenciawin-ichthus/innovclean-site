import Image from "next/image";
import Link from "next/link";
import { faqs, services } from "../lib/content";

export function LineIcon({ name, className }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    office: <><rect x="3" y="5" width="18" height="12" rx="1"/><path d="M12 17v4M8 21h8M7 9h10M7 12h6"/></>,
    monitor: <><rect x="3" y="3" width="18" height="13" rx="2"/><path d="M8 21h8m-4-5v5M6 6h12"/></>,
    sparkle: <><path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2ZM5 3v4M3 5h4"/></>,
    bottle: <><path d="M9 3h6v4H9zM10 7v4l-3 3v6h10v-6l-3-3V7M15 3h5M7 16h10"/></>,
    window: <><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18M3 12h18M15 6l3 3"/></>,
    carpet: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M5 8h14M5 16h14M8 12h8M3 8H1M3 16H1M21 8h2M21 16h2"/></>,
    brush: <><path d="M16 3 9 14m5-11h4M9 14l-5 2-2 5h12l-1-5-4-2ZM6 17v4M9 16v5"/></>,
    shield: <><path d="M12 2 4 5v6c0 5 3 8 8 11 5-3 8-6 8-11V5l-8-3Z"/><path d="m8 12 3 3 5-6"/></>,
    check: <><circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
    leaf: <><path d="M20 4C10 3 4 7 4 14a6 6 0 0 0 6 6c7 0 11-7 10-16Z"/><path d="M4 20 16 8"/></>,
    people: <><circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v3"/></>,
    heart: <path d="M12 20S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z"/>,
    arrow: <><path d="M6 18 18 6M7 6h11v11"/></>,
    pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  };
  return <svg className={className ?? "line-icon"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.sparkle}</svg>;
}

export function Photo({ file, alt, className="", priority=false, sizes="(max-width: 720px) 100vw, 50vw" }: {file:string;alt:string;className?:string;priority?:boolean;sizes?:string}) {
  return <div className={`photo ${className}`}><Image src={`/media/${file}`} alt={alt} fill sizes={sizes} priority={priority} /></div>;
}

export function ServiceCard({ service, compact=false }: {service: (typeof services)[number];compact?:boolean}) {
  return <article className={`service-card ${compact ? "service-card-compact":""}`} id={compact ? undefined : service.id}>
    <Photo file={service.image} alt={service.alt} sizes="(max-width: 720px) 100vw, (max-width: 1000px) 50vw, 33vw"/>
    <div className="service-card-body">
      <LineIcon name={service.icon}/>
      <h3>{service.title}</h3>
      <p>{compact ? service.short : service.text}</p>
      <Link className="service-link" href={compact ? `/services#${service.id}` : `/contact?service=${service.id}`}>
        {compact ? "Explore service" : "Enquire about this service"} <LineIcon name="arrow"/>
      </Link>
    </div>
  </article>;
}

export function FAQ({ limit }: {limit?:number}) {
  return <section className="section faq-section"><div className="shell faq-grid">
    <div><p className="eyebrow">Frequently asked questions</p><h2>Good to know before we start.</h2><p>Have a specific requirement? <Link className="inline-link" href="/contact">Get in touch with us.</Link></p></div>
    <div className="faq-list">{faqs.slice(0,limit).map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
  </div></section>;
}

export function QuoteCTA() {
  return <section className="section cta-section"><div className="shell cta-card">
    <div><p className="eyebrow eyebrow-on-dark">Request a quote</p><h2>Let’s discuss your workplace.</h2><p>Tell us where you are, what your space needs and how often you need cleaning.</p></div>
    <Link className="button button-lime" href="/contact">Request a free quote <LineIcon name="arrow"/></Link>
  </div></section>;
}
