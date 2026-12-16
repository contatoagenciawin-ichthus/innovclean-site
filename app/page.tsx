import Link from "next/link";
import HeroVideo from "./components/HeroVideo";
import { Photo, LineIcon, ServiceCard, FAQ, QuoteCTA } from "./components/Editorial";
import { services, strengths, SITE_URL, EMAIL, PHONE } from "./lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": SITE_URL + "/#business",
    name: "InnovClean Services Ltd",
    url: SITE_URL,
    telephone: PHONE,
    email: EMAIL,
    image: SITE_URL + "/media/hero-poster.webp",
    logo: SITE_URL + "/brand/logo-para-fundo-claro.png",
    areaServed: { "@type":"City", name:"London" },
    description: "Family-owned commercial cleaning company serving London and surrounding areas.",
    hasOfferCatalog: { "@type":"OfferCatalog", name:"Commercial cleaning services", itemListElement:services.map(s=>({"@type":"Offer",itemOffered:{"@type":"Service",name:s.title,description:s.short,url:SITE_URL+"/services#"+s.id}})) }
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <section className="hero">
      <HeroVideo/>
      <div className="hero-shade"/>
      <div className="shell hero-content">
        <p className="eyebrow eyebrow-on-dark">Commercial cleaning · London</p>
        <h1>Exceptional cleaning for exceptional workplaces.</h1>
        <p className="hero-lead">Professional commercial cleaning across London, tailored to your business, your people and the way you work.</p>
        <div className="hero-actions">
          <Link className="button button-lime" href="/contact">Request a free quote <LineIcon name="arrow"/></Link>
          <Link className="button button-outline" href="/services">Explore our services</Link>
        </div>
      </div>
    </section>
    <section className="benefit-band" aria-label="Our approach">
      <div className="shell benefits-grid">{strengths.map(s=><div key={s.title}><LineIcon name={s.icon}/><span>{s.title}</span></div>)}</div>
    </section>
    <section className="section"><div className="shell editorial-grid intro-grid">
      <Photo file="reception.webp" alt="Light-filled, orderly contemporary corporate reception" className="intro-photo"/>
      <div className="editorial-copy">
        <p className="eyebrow">About InnovClean</p>
        <h2>A family business. A professional standard.</h2>
        <p className="lead">InnovClean Services is a family-owned commercial cleaning company serving London and surrounding areas.</p>
        <p>We combine a personal approach with dependable cleaning and attention to detail. Our plans reflect the environment, the people who use it and the standards your business expects.</p>
        <Link className="text-link" href="/about">Meet InnovClean <LineIcon name="arrow"/></Link>
      </div>
    </div></section>
    <section className="section dark-section services-home"><div className="shell">
      <div className="section-heading heading-split"><div><p className="eyebrow eyebrow-on-dark">Our services</p><h2>Care for every part of your workplace.</h2></div><p>From regular office cleaning to specialist support, build a service around the needs of your premises.</p></div>
      <div className="services-grid home-services-grid">{[services[0],services[1],services[2],services[5]].map(s=><ServiceCard key={s.id} service={s} compact/>)}</div>
      <div className="services-more"><span>Window cleaning · Hygiene supplies · Deep cleaning · Sanitisation</span><Link className="button button-lime" href="/services">View all eight services <LineIcon name="arrow"/></Link></div>
    </div></section>
    <section className="section pale-section"><div className="shell editorial-grid">
      <div className="editorial-copy"><p className="eyebrow">Why InnovClean</p><h2>Attention to detail. Care for the people using the space.</h2><p className="lead">A professional cleaning service should work around your business, not the other way round.</p><div className="strength-list">{strengths.map(s=><div key={s.title}><LineIcon name={s.icon}/><div><h3>{s.title}</h3><p>{s.text}</p></div></div>)}</div></div>
      <Photo file="office-cleaning.webp" alt="Illustrative scene of cleaning in a stylish corporate meeting room" className="why-photo"/>
    </div></section>
    <section className="section responsibility"><div className="shell editorial-grid">
      <Photo file="supplies.webp" alt="Illustrative reusable microfibre cloths and refillable cleaning supplies" className="responsibility-photo"/>
      <div className="editorial-copy"><p className="eyebrow">Environmental responsibility</p><h2>Cleaner spaces, with a considered approach.</h2><p className="lead">Sustainability is part of the way we think about commercial cleaning.</p><p>We prioritise environmentally considered products and practical working methods where suitable, balancing the needs of your premises with service quality.</p><Link href="/about" className="text-link">Learn about our approach <LineIcon name="arrow"/></Link></div>
    </div></section>
    <section className="section process-section"><div className="shell">
      <div className="section-heading centered"><p className="eyebrow">How it works</p><h2>A clear plan from the first conversation.</h2></div>
      <div className="process-grid">{[["Understand your space","Tell us your location, workplace type and priorities."],["Shape the service","We discuss your cleaning requirements and preferred schedule."],["Keep standards aligned","Clear communication helps the service adapt as your needs change."]].map(([title,desc],i)=><article key={title}><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </div></section>
    <section className="area-section"><div className="shell area-grid"><div><p className="eyebrow eyebrow-on-dark">Areas we serve</p><h2>London and surrounding areas.</h2><p>Share your postcode with us to confirm whether we can cover your workplace.</p><Link className="button button-lime" href="/contact">Check your area <LineIcon name="arrow"/></Link></div><div className="area-photo" role="img" aria-label="London commercial skyline"/></div></section>
    <FAQ limit={4}/>
    <QuoteCTA/>
  </>;
}
