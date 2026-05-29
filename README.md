# Clarity Ops v2

Premium website for clarity-ops-site.netlify.app.
Built on Astro 6 + GSAP + Lenis + SplitType.

---

## Setup

Requirements: Node 24 (see .nvmrc)

    nvm use          # switches to Node 24
    npm ci           # install exact pinned versions
    npm run dev      # dev server at localhost:4321

---

## Build and Deploy

    npm run build    # produces static output in dist/
    npm run preview  # preview the built site locally

Deploy happens automatically via GitHub and Netlify.
Push to main branch triggers a deploy. No manual steps.

Never use Netlify Drop. Always push to GitHub first.

---

## Updating Content

All copy lives in one file: src/data/content.yaml

Open it, make your change, save. Run npm run build and push.

### Add a testimonial

    testimonials:
      enabled: true   # change false to true
      items:
        - name: "Jane Smith"
          company: "Smith Signs & Graphics"
          role: "Owner"
          quote: "Jake found three hours a day I didn't know I was losing."

The TestimonialGrid component auto-renders once enabled: true and items exist.

### Update the proof bar (hero metrics)

    metrics:
      auditsCompleted: 7       # update after each completed audit
      hoursPerWeek: "5-20"
      satisfactionRate: "100%"

### Update monthly slots (urgency line)

    monthlySlots:
      total: 4
      remaining: 1
      month: "July"

### Enable the lead capture section (once PDF checklist is ready)

    leadCapture:
      enabled: true
      formEmbedUrl: "https://app.convertkit.com/forms/YOUR-FORM-ID/subscriptions"

### Enable face-to-camera video (once Loom is recorded)

    hero:
      videoEnabled: true
      videoUrl: "https://www.loom.com/embed/YOUR-LOOM-ID"

### Update Calendly links

    booking:
      primaryUrl: "https://calendly.com/jake-clarityops/audit"
      fitCallUrl: "https://calendly.com/jake-clarityops/fit-call"

---

## Nurture Emails

Three email templates live in src/emails/:
- nurture-1.md: delivers PDF + one actionable tip (send immediately on opt-in)
- nurture-2.md: mini case study from a real audit (send 3 days later)
- nurture-3.md: soft CTA to book the audit (send 5 days after nurture-2)

Paste into ConvertKit (or Beehiiv) as a 3-email automation.
Replace all [PLACEHOLDER] values before activating.

---

## Tech Stack

| Package    | Version | Purpose                                          |
|------------|---------|--------------------------------------------------|
| astro      | 6.4.2   | Static site generator                            |
| gsap       | 3.15.0  | Scroll animations (ScrollTrigger included)       |
| lenis      | 1.3.23  | Smooth scroll (desktop only, off on mobile)      |
| split-type | 0.3.4   | Text splitting for character animations          |

All versions pinned exactly. Run npm ci (not npm install) in CI.
See LICENSES.md for licensing details.

---

## Session Build Plan

- Session 1 (done): Scaffold + Hero + Pain + Value Stack + Social Proof + base layout
- Session 2: Offer + Frameworks + FAQ + Lead Capture + Footer + Calendly + Plausible
- Session 3: Mobile pass + Lighthouse audit + fallback.html + final QA + deploy

---

## Monthly Iteration Cadence

After every completed audit:
1. Update content.yaml metrics (auditsCompleted, etc.)
2. Request testimonial. If received, add to testimonials.items and set enabled: true
3. If a new objection surfaced, add to faq.items

First Monday of each month:
1. Check Plausible (scroll depth, CTA clicks, bounce rate)
2. Pick ONE element to change
3. Update content.yaml, build, push, deploy
4. Log what changed and result
