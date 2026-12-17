import { NextRequest, NextResponse } from "next/server";
import { EMAIL, services } from "../../lib/content";

const spaces = ["Office","Studio","Other commercial workplace","Other"];
const frequencies = ["Daily","Weekly","One-off","Other / to discuss"];
export async function POST(req:NextRequest){
  const key=process.env.RESEND_API_KEY;
  const from=process.env.QUOTE_FROM_EMAIL;
  if(!key || !from || process.env.QUOTE_DIRECT_ENABLED !== "true") return NextResponse.json({error:"Direct delivery is unavailable."},{status:503});
  if(req.headers.get("origin") !== req.nextUrl.origin) return NextResponse.json({error:"Invalid origin."},{status:403});
  if(!req.headers.get("content-type")?.includes("application/json")) return NextResponse.json({error:"Invalid request."},{status:415});
  if(Number(req.headers.get("content-length") || 0)>8000) return NextResponse.json({error:"Request too large."},{status:413});
  let data:Record<string,unknown>;
  try {const raw=await req.text();if(raw.length>8000) throw new Error();data=JSON.parse(raw);if(!data || typeof data!=="object" || Array.isArray(data)) throw new Error();} catch {return NextResponse.json({error:"Invalid request."},{status:400});}
  const get=(field:string,max:number)=>typeof data[field]==="string"?(data[field] as string).trim().replace(/\r/g,"").slice(0,max):"";
  if(get("website",100)) return NextResponse.json({error:"Invalid request."},{status:400});
  const name=get("name",120),email=get("email",160),phone=get("phone",40),area=get("area",100),space=get("space",80),frequency=get("frequency",80),details=get("details",600),service=services.find(s=>s.id===get("service",80))?.title || "To discuss";
  if(!name || !area || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !spaces.includes(space) || !frequencies.includes(frequency)) return NextResponse.json({error:"Please check the required fields."},{status:400});
  const text=[["Name / company",name],["Email",email],["Phone",phone],["Area",area],["Space",space],["Service",service],["Frequency",frequency],["Details",details]].filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join("\n");
  try {
    const res=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to:[EMAIL],reply_to:email,subject:"Commercial cleaning enquiry | InnovClean",text}),signal:AbortSignal.timeout(10000)});
    if(!res.ok) return NextResponse.json({error:"Email delivery unavailable."},{status:502});
    return NextResponse.json({ok:true});
  } catch {return NextResponse.json({error:"Email delivery unavailable."},{status:502});}
}
