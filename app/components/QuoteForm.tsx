"use client";
import { useState, type FormEvent } from "react";
import { EMAIL, services } from "../lib/content";

type Status = "idle" | "sending" | "sent" | "error";
export default function QuoteForm({ initialService="", directAvailable=false }: {initialService?:string;directAvailable?:boolean}) {
 const [status,setStatus] = useState<Status>("idle");
 const [message,setMessage] = useState("");
 const [fallback,setFallback] = useState("");
 const [chosenService,setChosenService] = useState(initialService);
 async function submit(e:FormEvent<HTMLFormElement>){
   e.preventDefault();
   const form=e.currentTarget;
   const fields=Object.fromEntries(new FormData(form).entries());
   const text=[["Name / company",fields.name],["Email",fields.email],["Telephone",fields.phone],["Postcode / area",fields.area],["Type of space",fields.space],["Service",services.find(s=>s.id===fields.service)?.title || "To discuss"],["Frequency",fields.frequency],["Details",fields.details]].filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join("\n");
   const href=`mailto:${EMAIL}?subject=${encodeURIComponent("Commercial cleaning enquiry")}&body=${encodeURIComponent(text)}`;
   setFallback(href);
   if(!directAvailable){window.location.href=href;setStatus("idle");setMessage("Your enquiry is ready in your email app. Please send it there to complete the request.");return;}
   setStatus("sending");setMessage("");
   try{
     const res=await fetch("/api/quote",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(fields)});
     if(!res.ok) throw new Error("failed");
     form.reset();setChosenService(initialService);setStatus("sent");setMessage("Thank you. Your enquiry has been submitted to InnovClean.");
   }catch{setStatus("error");setMessage("We couldn't submit your enquiry directly. You can use the email option below or call us.");}
 }
 return <form className="quote-form" onSubmit={submit}>
   <div className="form-heading"><p className="eyebrow">Request a quote</p><h2>Tell us what you need.</h2><p>Share a few details so we can discuss the right cleaning plan.</p></div>
   <div className="form-grid">
     <label className="field field-full">Name & company <input name="name" autoComplete="organization" required maxLength={120} placeholder="Your name and organisation"/></label>
     <label className="field">Email <input name="email" type="email" autoComplete="email" required maxLength={160} placeholder="you@company.co.uk"/></label>
     <label className="field">Telephone (optional) <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+44"/></label>
     <label className="field">London postcode / area <input name="area" autoComplete="postal-code" required maxLength={100} placeholder="e.g. EC2 or your area"/></label>
     <label className="field">Type of space <select name="space" required defaultValue=""><option value="" disabled>Select an option</option>{["Office","Studio","Other commercial workplace","Other"].map(v=><option key={v}>{v}</option>)}</select></label>
     <label className="field">Service <select name="service" value={chosenService} onChange={e=>setChosenService(e.target.value)}><option value="">To discuss</option>{services.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
     <label className="field">Preferred frequency <select name="frequency" required defaultValue=""><option value="" disabled>Select an option</option>{["Daily","Weekly","One-off","Other / to discuss"].map(v=><option key={v}>{v}</option>)}</select></label>
     <label className="field field-full">Anything else? (optional)<textarea name="details" rows={3} maxLength={600} placeholder="Tell us about the space or your priorities."/></label>
     <div className="honeypot" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
   </div>
   <p className="form-privacy">We use your details to respond to this enquiry. Read our <a href="/privacy">privacy notice</a>.</p>
   <button type="submit" className="button button-dark quote-submit" disabled={status==="sending"}>{status==="sending"?"Submitting…":directAvailable?"Request my quote":"Prepare quote enquiry by email"} <span aria-hidden="true">↗</span></button>
   {!directAvailable && <p className="form-note">This creates an email in your email app, ready for you to send.</p>}
   {message && <p className={`form-status ${status==="error"?"error":""}`} role="status">{message}</p>}
   {status==="error" && fallback && <a className="text-link" href={fallback}>Send enquiry by email instead ↗</a>}
 </form>;
}
