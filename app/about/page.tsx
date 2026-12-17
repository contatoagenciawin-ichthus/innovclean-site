import type { Metadata } from "next";
import { Photo, LineIcon, QuoteCTA } from "../components/Editorial";
export const metadata: Metadata = {
 title:"About our family-owned cleaning company",
 description:"InnovClean Services is a family-owned commercial cleaning company serving London and surrounding areas.",
 alternates:{canonical:"/about"}
};
const values=[
 ["check","Quality","High standards, attention to detail and a consistent approach to every workplace."],
 ["leaf","Sustainability","Environmentally considered products and methods wherever suitable."],
 ["shield","Integrity","Clear, honest relationships built around trust and responsible service."],
 ["sparkle","Innovation","Practical improvements that help cleaning become more effective."],
 ["heart","Customer focus","Listening carefully and adapting the service to the needs of each client."],
 ["people","Teamwork","A supportive approach that recognises great service depends on people working together."],
];
export default function AboutPage(){
 return <>
   <section className="inner-hero"><div className="shell inner-hero-grid"><div><p className="eyebrow eyebrow-on-dark">About InnovClean</p><h1>A family business with a professional standard.</h1><p>Commercial cleaning built around quality, reliability and the people who use each space.</p></div><Photo file="office-cleaning.webp" alt="Illustrative photo of professionals cleaning a corporate workplace" priority/></div></section>
   <section className="section"><div className="shell editorial-grid"><Photo file="reception.webp" alt="Welcoming, well-maintained corporate reception area" className="intro-photo"/><div className="editorial-copy"><p className="eyebrow">Our approach</p><h2>Care for the space. Respect for the people in it.</h2><p className="lead">InnovClean Services is a family-owned commercial cleaning company serving London and the surrounding areas.</p><p>Our culture is built around the well-being of both clients and employees. We combine dependable cleaning standards with a responsive, personalised approach, keeping the practical needs of each site at the centre.</p><p>We prioritise environmentally considered products and thoughtful working methods where they are suitable.</p></div></div></section>
   <section className="section dark-section"><div className="shell purpose-grid"><article><p className="eyebrow eyebrow-on-dark">Our mission</p><h2>Exceptional cleaning that supports healthier spaces and lasting relationships.</h2><p>We aim to deliver services centred on sustainability, innovation and customer satisfaction.</p></article><article><p className="eyebrow eyebrow-on-dark">Our vision</p><h2>Help raise the standard of responsible commercial cleaning.</h2><p>By combining quality, eco-conscious practices and a service model that remains personal.</p></article></div></section>
   <section className="section"><div className="shell"><div className="section-heading centered"><p className="eyebrow">Our values</p><h2>Principles that show up in the work.</h2></div><div className="values-grid">{values.map(([icon,title,text])=><article key={title}><LineIcon name={icon}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
   <section className="section pale-section"><div className="shell editorial-grid"><div className="editorial-copy"><p className="eyebrow">Responsibility</p><h2>Thoughtful choices for everyday cleaning.</h2><p>We prioritise environmentally considered products and working methods where appropriate. We discuss the needs of each space and look for a practical balance between service quality and environmental responsibility.</p></div><Photo file="supplies.webp" alt="Illustrative view of reusable cloths and cleaning products" className="intro-photo"/></div></section>
   <QuoteCTA/>
 </>;
}
