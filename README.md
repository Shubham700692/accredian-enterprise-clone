# Accredian Enterprise — Full Stack Intern Assignment

A partial clone of [enterprise.accredian.com](https://enterprise.accredian.com/) built with Next.js 15 (App Router), TypeScript, and Tailwind CSS.

## 🚀 Live Demo

> Deploy to Vercel and paste link here before submission.

## 📦 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + custom CSS variables
- **Icons**: lucide-react
- **API**: Next.js API Routes (built-in)
- **Deployment**: Vercel

## 🗂 Project Structure

```
accredian-enterprise/
├── app/
│   ├── layout.tsx          # Root layout, Google Fonts, metadata
│   ├── page.tsx            # Assembles all page sections
│   ├── globals.css         # Design tokens, animations, utilities
│   └── api/
│       └── leads/
│           └── route.ts    # POST /api/leads — captures form submissions
├── components/
│   ├── Navbar.tsx          # Sticky nav, scroll-aware bg, mobile drawer
│   ├── Hero.tsx            # Dark hero, animated dashboard mockup, stats
│   ├── Features.tsx        # 6 platform capability cards + CTA strip
│   ├── Programs.tsx        # 6 program cards with IIT/IIM partnerships
│   ├── Outcomes.tsx        # Animated counters + 4-step process
│   ├── Testimonials.tsx    # 4 customer quote cards
│   ├── Partners.tsx        # Academic + corporate partner grid
│   ├── ContactForm.tsx     # Lead capture form (calls /api/leads)
│   └── Footer.tsx          # Links, newsletter signup, social icons
```

## ⚙️ Setup Instructions

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/accredian-enterprise.git
cd accredian-enterprise

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

## 🤖 AI Usage Explanation

I used **Claude (Anthropic)** during this assignment. Here's exactly where and how:

| Area | What AI helped with | What I changed manually |
|------|---------------------|------------------------|
| Component scaffolding | Generated initial structure for all 8 components | Adjusted layout proportions, spacing, section ordering |
| Tailwind classes | Suggested utility class patterns for cards and grids | Customised color palette to match Accredian's navy/blue brand |
| Copy & content | Drafted placeholder testimonials and feature descriptions | Verified alignment with actual enterprise.accredian.com content |
| Animation CSS | Provided `fadeUp` keyframe pattern | Tuned timing delays so staggered entries feel natural, not robotic |
| API route | Generated boilerplate for Next.js route handler | Added input validation, error handling, and structured response |
| TypeScript types | Helped type form state and component props | Fixed lucide-react icon compatibility issues manually |

**What I intentionally did not rely on AI for:**
- Final design decisions (color contrast, padding ratios, font pairing)
- The dashboard mockup inside Hero (built the bar chart and progress bars by hand)
- Responsiveness QA — reviewed every breakpoint manually
- Counter animation logic using `IntersectionObserver`

## 💡 Approach Taken

1. **Reference first** — Studied the live site to identify all sections and content hierarchy
2. **Mobile-first** — Built each component for mobile layout, then extended for tablet/desktop
3. **Component isolation** — Each section is a self-contained component with no shared state, making them easy to reorder or swap
4. **Smooth scrolling** — Navbar and CTA buttons all use `scrollIntoView` with anchor IDs rather than Next.js routing, since this is a single-page layout
5. **Bonus: Lead API** — `/api/leads` stores submissions in-memory (ready to swap for a real DB like Supabase or MongoDB)

## 🔧 Improvements I'd Make With More Time

- **Real database** — Connect `/api/leads` to Supabase or PlanetScale to persist leads across sessions
- **Email notification** — Use Resend or Nodemailer to email the sales team on each submission
- **CMS for programs** — Pull program cards from a headless CMS (Sanity/Contentful) so non-devs can update content
- **Animations with Framer Motion** — Add scroll-triggered entrance animations to each section using `useInView`
- **Dark mode** — The hero already uses a dark background; extending this across the whole site would look sharp
- **Proper image assets** — Replace text-based partner logos with actual SVG assets
- **End-to-end tests** — Add Playwright tests for the form submission flow

## 📬 Submission

Form: https://docs.google.com/forms/d/e/1FAIpQLSeC-GbWRJNCY5ja3nFV8a2G4ChP4Ar_7lMZSbLAtcKRP0oJ2Q/viewform
