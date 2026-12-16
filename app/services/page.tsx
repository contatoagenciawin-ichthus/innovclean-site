import type { Metadata } from "next";
import Link from "next/link";
import { Photo, ServiceCard, FAQ, QuoteCTA, LineIcon } from "../components/Editorial";
import { services, SITE_URL } from "../lib/content";

export const metadata: Metadata = {
 title:"Commercial cleaning services in London",
 description:"Daily office cleaning, housekeeping, electronics, hygiene supplies, window, carpet, deep cleaning and sanitisation services in London.",
 alternates:{canonical:"/services"},
};
export default function ServicesPage() {
 const schema={"@context":"https://schema.org","@type":"ItemList",name:"InnovClean commercial cleaning services",itemListElement:services.map((s,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Service",name:s.title,description:s.text,url:SITE_URL+"/services#"+s.id,provider:{"@id":SITE_URL+"/#business"}}}))};
 return <>
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
   <section className="inner-hero"><div className="shell inner-hero-grid"><div><p className="eyebrow eyebrow-on-dark">Our services</p><h1>Commercial cleaning shaped around your workplace.</h1><p>From daily office care to specialist cleaning, we build practical service plans around the environment and the people who use it.</p><Link className="button button-lime" href="/contact">Request a free quote <LineIcon name="arrow"/></Link></div><Photo file="boardroom.webp" alt="Orderly modern commercial meeting room" priority/></div></section>
   <section className="section"><div className="shell">
     <div className="section-heading"><p className="eyebrow">What we do</p><h2>Choose the services your workplace needs.</h2><p>Combine services and cleaning frequencies into a tailored plan for your premises. Each enquiry begins with your requirements.</p></div>
     <div className="services-grid services-all">{services.map(s=><ServiceCard key={s.id} service={s}/>)}</div>
   </div></section>
   <section className="section pale-section"><div className="shell editorial-grid">
     <div className="editorial-copy"><p className="eyebrow">Specialist electronics cleaning</p><h2>Considered care for technology-rich workspaces.</h2><p>Workstations and the surrounding areas require a thoughtful approach. Let us know about the equipment and requirements of your office before agreeing the scope of the service.</p><Link href="/contact?service=electronics-cleaning" className="text-link">Discuss your requirements <LineIcon name="arrow"/></Link></div>
     <video className="workstation-video" controls muted playsInline preload="none" poster="/media/workstation.webp" aria-label="Illustrative view of a contemporary computer workstation"><source src="/media/workstation.mp4" type="video/mp4"/></video>
   </div></section>
   <FAQ/>
   <QuoteCTA/>
 </>;
}
