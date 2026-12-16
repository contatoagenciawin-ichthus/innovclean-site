"use client";
import Link from "next/link";
import {useRef} from "react";
export default function MobileMenu({nav}:{nav:{href:string;label:string}[]}){
 const details=useRef<HTMLDetailsElement>(null);
 const close=()=>{if(details.current) details.current.open=false;};
 return <details className="mobile-nav" ref={details}><summary aria-label="Open navigation">Menu ☰</summary><nav className="mobile-nav-panel" aria-label="Primary mobile navigation">{nav.map(n=><Link key={n.href} href={n.href} onClick={close}>{n.label}</Link>)}<Link href="/contact" onClick={close}>Request a quote</Link></nav></details>;
}
