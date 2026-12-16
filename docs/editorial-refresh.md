# Editorial refresh — InnovClean Services
Baseline: 9cbdc4d (production site as found before revision). Keep the original commit unchanged. 
- New visual hero: the three supplied user clips combined (cleaning team, boardroom, reception); fourth clip used on Services.
- Still images: extracted from supplied video files. Additional editorial illustrations generated for supplies, electronics, window care, carpet and sanitisation. These are not verified photographs of InnovClean staff or premises. Replace with real authorised photography when available.
- Brand colours, logo and editorial heading style retained. British English, eight verified service categories, no invented reviews or credentials.
- Canonical host established from Vercel apex redirect: https://www.innovclean.co.uk.
- Attribution footer: Website by Ichthus Marketing, nofollow. Client approval required before public production publication.
- Enquiry form: functional mailto fallback while direct delivery is unconfigured. Direct sending is gated by QUOTE_DIRECT_ENABLED=true, RESEND_API_KEY and QUOTE_FROM_EMAIL, with fixed client recipient. Before enabling, verify sender domain, confirm client authorisation and data processing arrangements, implement durable abuse protection/rate limits (e.g. Vercel WAF) and run a real delivery test. No email credentials committed.
- Review pending: client photography, coverage by postcode, insurance, certifications, response time, reviews. Do not publish unsupported claims.
- Preview is noindex via Vercel and robots disallow in preview; publish only after approval.
