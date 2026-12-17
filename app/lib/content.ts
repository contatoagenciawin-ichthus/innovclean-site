export const SITE_URL = "https://www.innovclean.co.uk";
export const PHONE = "+44 7759 055926";
export const EMAIL = "sales@innovclean.co.uk";
export const WHATSAPP = "https://wa.me/447759055926";

export const services = [
  { id:"office-cleaning", title:"Daily office cleaning", image:"office-cleaning.webp", alt:"Illustrative scene of professional cleaning in a meeting room", icon:"office", short:"Reliable, flexible cleaning that fits your working day.", text:"A regular cleaning plan designed around the size, layout and schedule of your office. Keep desks, meeting rooms, communal areas and everyday workspaces ready for the people who use them." },
  { id:"electronics-cleaning", title:"Specialist electronics cleaning", image:"electronics.webp", alt:"Illustrative scene of careful cleaning around a computer workstation", icon:"monitor", short:"Considered care around workstations and sensitive technology.", text:"Careful cleaning for environments with a high volume of electronic equipment, with attention to dust and surrounding work surfaces. Tell us about your equipment and any site-specific requirements when requesting a quote." },
  { id:"housekeeping", title:"Housekeeping services", image:"reception.webp", alt:"Light and orderly corporate reception area", icon:"sparkle", short:"Shared spaces that remain orderly and welcoming.", text:"Bespoke housekeeping and workplace hospitality support for reception areas, meeting spaces and other shared environments. We shape the service around your day-to-day priorities." },
  { id:"hygiene-supplies", title:"Cleaning & hygiene supplies", image:"supplies.webp", alt:"Illustrative cleaning trolley with reusable cloths and unbranded supplies", icon:"bottle", short:"Practical support with the essentials your workplace needs.", text:"Management of cleaning products and hygiene essentials across your premises, including environmentally considered options where suitable. Discuss your current supplies and preferences with us." },
  { id:"window-cleaning", title:"Window cleaning", image:"window.webp", alt:"Illustrative scene of a professional cleaning interior office glazing", icon:"window", short:"Clear, presentable glass for a better first impression.", text:"Professional window care designed to help keep glass clean, clear and presentable. We discuss the glazing, accessibility and scope of work before agreeing a suitable plan." },
  { id:"carpet-cleaning", title:"Carpet cleaning", image:"carpet.webp", alt:"Illustrative scene of professional carpet cleaning in an office corridor", icon:"carpet", short:"Focused care for carpets in busy commercial environments.", text:"Cleaning to refresh the appearance of commercial carpets and help maintain cleaner flooring in busy environments. The appropriate approach depends on the carpet, condition and needs of your workplace." },
  { id:"deep-cleaning", title:"Deep cleaning", image:"hero-poster.webp", alt:"Illustrative scene of a team cleaning a corporate meeting room", icon:"brush", short:"A more thorough reset when routine cleaning is not enough.", text:"More intensive cleaning for areas that need extra attention beyond the regular routine. We can discuss one-off requirements, priorities and the scope of each deep clean." },
  { id:"sanitisation", title:"Sanitisation services", image:"sanitisation.webp", alt:"Illustrative close-up of cleaning commonly touched office surfaces", icon:"shield", short:"Additional attention to frequently used shared surfaces.", text:"Hygiene-focused cleaning for areas where greater attention to shared surfaces is required. The approach is shaped around the environment and its practical needs." },
] as const;

export const strengths = [
  { icon:"check", title:"Tailored cleaning plans", text:"A combination of services built around your premises and priorities." },
  { icon:"clock", title:"Flexible scheduling", text:"Cleaning routines planned around the way your workplace operates." },
  { icon:"leaf", title:"Eco-conscious approach", text:"Environmentally considered products and methods, where suitable." },
  { icon:"people", title:"Personal service", text:"A responsive, family-owned business that values clear communication." },
] as const;

export const faqs = [
  ["What areas do you cover?", "We serve London and surrounding areas. Share your postcode or area so we can confirm coverage for your workplace."],
  ["Can I combine several cleaning services?", "Yes. We can combine regular office cleaning, housekeeping and other services into a plan tailored to your site."],
  ["How often can cleaning be scheduled?", "We offer flexible scheduling, including daily and weekly routines depending on the service and your requirements."],
  ["Do you use environmentally considered products?", "We prioritise environmentally considered products and methods where appropriate to the service and the needs of each workplace."],
  ["Do we need to provide cleaning products?", "InnovClean can supply cleaning products and equipment as part of the agreed plan. Tell us if your site has specific preferences."],
  ["How do I request a quote?", "Tell us your location, workspace type, preferred frequency and any relevant requirements. We can then discuss a suitable cleaning plan."],
] as const;
