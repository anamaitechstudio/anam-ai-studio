# Anam AI Studio — CV & Resume Redesign (change report)

Stack kept: plain HTML/CSS/JS, no build step (Vercel/GitHub Pages). Original is backed up in `anam-ai-studio-BACKUP-original.zip`.

## Preserved unchanged
GA `G-CHBT2CD6E9`, Google verification file, robots.txt, sitemap.xml (single URL), canonical + OG/Twitter URLs, JSON-LD (description/price range reworded), WhatsApp 923166687805, email, Facebook/LinkedIn/Instagram/TikTok links, the 4 existing client reviews, `ats-resume.jpg`, `professional-resume.jpg`, `contact.php.txt`.

## Changed
- Purple theme replaced with the 5-colour palette. Title/meta descriptions made CV-only.
- Removed: AI Services, Data Entry, MS Office, Design services/pricing, data-entry samples, blog placeholders, self-rated skill bars, "5-Star Rated" badge, fake-success contact form, marquee.
- Added: 5 different CV templates (live-rendered), builder with live preview + template switching, Download PDF (browser print → Save as PDF), order flow with local reference, 5-review slider, counters.
- The 8 "pages" are sections of one page (same URL, SEO unchanged); sitemap needs no change.

## Order system — what is and isn't real
No backend exists on this static site. "Place Order Request" generates a reference locally and gives a pre-filled WhatsApp message / email to the studio. Nothing is stored on a server, so the order exists only once the customer sends it. File upload is not supported (customers attach in WhatsApp). For true server-side orders, add Web3Forms/Formspree or a Vercel function.

## Needs your decision
1. `images/logo.png` and `images/profile.jpg` are referenced by the original but were NOT in the zip. Add them (hero photo is not used in this version).
2. Stats: only the existing "100+ resumes" and "2+ years" are shown. "300+ clients" was not used — confirm if real.
3. Reviews 2 and 4 mention PDF-to-Word / PowerPoint (non-CV). Kept as real reviews; say if you want them removed.
4. Footer GitHub link points to github.com (generic); kept, replace with your profile or remove.
5. Original README said css/ js/ images/ folders; the zip is flat, so CSS/JS are at root here.

## Tested (headless Chromium)
Template selection, live preview, form validation, order confirmation, mobile 375px overflow, no JS errors. Not tested: real PDF output on your devices, live analytics, WhatsApp delivery.
