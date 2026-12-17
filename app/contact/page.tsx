import type { Metadata } from "next";
import { Photo, LineIcon } from "../components/Editorial";
import QuoteForm from "../components/QuoteForm";
import { PHONE, EMAIL, WHATSAPP, services } from "../lib/content";

export const metadata:Metadata={title:"Contact | Request a commercial cleaning quote",description:"Tell InnovClean about your workplace and request a tailored commercial cleaning quote in London and surrounding areas.",alternates:{canonical:"/contact"}};
export default async function ContactPage({searchParams}:{searchParams:Promise<{service?:string}>}){
 const params=await searchParams;
 const selected=services.some(s=>s.id===params.service) ? params.service : "";
 const directAvailable=Boolean(process.env.QUOTE_DIRECT_ENABLED==="true" && process.env.RESEND_API_KEY && process.env.QUOTE_FROM_EMAIL);
 return <section className="contact-page"><div className="shell contact-grid">
   <div className="contact-copy"><p className="eyebrow eyebrow-on-dark">Contact InnovClean</p><h1>Tell us about your space.</h1><p>Whether you need an ongoing office-cleaning plan, specialist support or a one-off deep clean, we’d be happy to discuss your requirements.</p>
     <div className="contact-details">
       <div><span>Phone</span><a href="tel:+447759055926">{PHONE}</a></div>
       <div><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
       <div><span>Areas we serve</span><p>London and surrounding areas, UK</p></div>
     </div>
     <div className="contact-actions"><a className="button button-outline" href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp <LineIcon name="arrow"/></a><a className="button button-outline" href={`mailto:${EMAIL}`}>Email us <LineIcon name="arrow"/></a></div>
     <Photo className="contact-photo" file="boardroom.webp" alt="Contemporary commercial meeting room"/>
   </div>
   <QuoteForm initialService={selected} directAvailable={directAvailable}/>
 </div></section>;
}
