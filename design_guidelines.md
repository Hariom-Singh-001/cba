# CBA Design Guidelines
## Crowdfunding & Blood Management System

### Design Approach
**Healthcare-Inspired Dark Theme** - Modern, professional interface that balances medical trustworthiness with social impact energy. Draw inspiration from healthcare platforms like Zocdoc and modern fintech apps like Stripe for clean, conversion-focused design.

---

## Core Design Elements

### A. Color System
**Primary Palette:**
- Background: `#1a1a2e` (deep navy-black)
- Secondary Background: `#16213e` (medium navy)
- Accent Dark: `#0f3460` (rich blue)
- Primary Accent: `#e94560` (vibrant red-pink for CTAs, blood donation theme)
- Secondary Accent: `#00adb5` (medical teal for crowdfunding/equipment)

**Usage:**
- Primary CTAs and blood donation elements: `#e94560`
- Crowdfunding/medical equipment elements: `#00adb5`
- Text on dark: White with 90% opacity for primary, 70% for secondary
- Card backgrounds: `#16213e` with subtle border `#0f3460`

### B. Typography
**Font Stack:** 
- Primary: 'Inter' or 'DM Sans' (Google Fonts) - clean, modern, highly readable
- Accent/Headers: 'Poppins' semibold for impactful headlines

**Hierarchy:**
- Hero Headlines: text-5xl to text-6xl, font-semibold
- Section Headers: text-3xl to text-4xl, font-semibold
- Card Titles: text-xl, font-medium
- Body Text: text-base, regular weight
- Small Text/Labels: text-sm, opacity-70

### C. Layout System
**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistency

**Grid Structure:**
- Container: max-w-7xl with px-4 to px-8
- Three-column feature grids on desktop (grid-cols-1 md:grid-cols-3)
- Two-column layouts for forms and content splits

**Component Spacing:**
- Section padding: py-16 to py-24
- Card padding: p-6 to p-8
- Gap between cards: gap-6

---

## Page-Specific Guidelines

### Landing Page (Home)
**Layout:**
- Full-height hero section (h-screen) with medical video background (dark overlay 60% opacity)
- Left-side vertical advertisement slider (w-16 fixed, subtle animations)
- Floating navigation bar at top (backdrop-blur-lg, bg-opacity-80)
- Grid sections: Impact Statistics (3-col), Three Main Services Cards, Success Stories Preview, CTA section

**Hero Section:**
- Centered content with large headline about CBA mission
- Two prominent CTAs: "Start Making a Difference" (primary red) and "Learn More" (outline teal)
- Subtle pulse animation on primary CTA
- Background video with dark gradient overlay

**Floating Chatbot:**
- Bottom-right corner (fixed position)
- Circular button with medical cross icon (60px diameter)
- Teal accent color `#00adb5`
- Expands to chat interface on click

### Sub-Pages: Donate Blood, Raise Funds, Medical Equipment
**Shared Structure:**
- Hero banner (h-64) with relevant imagery and page title
- Multi-step forms with progress indicators
- Information cards with icons (Heroicons)
- Success confirmation modals

**Donate Blood Page:**
- Blood type selector (visual cards with blood drop icons)
- Eligibility criteria checklist with checkmark icons
- Appointment booking calendar interface
- Donation history timeline for logged-in users

**Raise Funds Page:**
- Campaign creation wizard (multi-step)
- Progress bars for funding goals
- Featured campaigns grid (card-based, 2-3 columns)
- Category filters with pill-style buttons

**Medical Equipment Page:**
- Equipment catalog grid with images
- Filter sidebar (collapsible on mobile)
- Request equipment form
- Availability status badges (green/red indicators)

### Login Page
**Design:**
- Split-screen layout (50/50 on desktop, stacked mobile)
- Left: Login form with CBA branding
- Right: Background medical image with overlay and inspirational quote
- Social login options with icon buttons
- "Forgot Password" link in small text
- Subtle form field focus states (border glow in accent colors)

### Success Stories Page
**Layout:**
- Masonry grid of story cards (2-3 columns)
- Each card: Image, headline, excerpt, "Read More" link
- "Share Your Story" prominent CTA button (sticky header on scroll)
- Filter tabs: All Stories, Blood Donation, Fundraising, Equipment

**Share Story Form Modal:**
- Overlay with backdrop blur
- Form fields: Name, Story Type (dropdown), Title, Story (textarea), Image Upload
- Character counter on textarea
- Submit button with loading state

### Leaderboard Page
**Design:**
- Top contributors podium (1st, 2nd, 3rd with visual hierarchy)
- Ranked list with avatars, names, contribution counts, badges
- Filter tabs: Overall, Blood Donations, Funds Raised, Equipment Donated
- "Start Contributing" CTA opens registration modal

**User Registration Modal:**
- Multi-step: Personal Info → Account Setup → Preferences
- Progress dots indicator at top
- Form validation with inline error messages
- Success screen with confetti animation

---

## Component Library

### Navigation
- Glassmorphism effect: backdrop-blur-md, bg-white/10
- Logo on left (CBA branding)
- Nav links centered with hover underline effect
- Profile icon/button on right

### Buttons
**Primary CTA:** bg-[#e94560], rounded-lg, px-8 py-3, hover scale-105
**Secondary CTA:** border-2 border-[#00adb5], text-[#00adb5], hover bg-[#00adb5]/10
**Ghost Buttons:** Text only with subtle hover background

### Cards
- Rounded-xl, bg-[#16213e], border border-[#0f3460]/50
- Hover: subtle lift effect (transform translateY(-4px))
- Inner padding: p-6
- Icon/image at top, title, description, action button at bottom

### Forms
- Input fields: bg-[#0f3460], border border-white/10, rounded-lg, text-white
- Focus state: border-[#00adb5], ring-2 ring-[#00adb5]/20
- Labels: text-sm, text-white/70, mb-2
- Error messages: text-[#e94560], text-sm, mt-1

### Modals
- Full-screen overlay: bg-black/70
- Modal container: max-w-2xl, bg-[#16213e], rounded-2xl, p-8
- Close button: top-right, text-white/50, hover text-white

---

## Interactive Elements

### Animations (Minimal Use)
- Page transitions: fade-in on load
- Card hover: subtle scale and lift
- Button clicks: ripple effect
- Form submissions: loading spinner
- Success states: checkmark animation

### Video Background
- Looped medical footage (healthcare professionals, technology, helping people)
- Muted autoplay
- Dark overlay (rgba(0,0,0,0.6))
- Fallback: gradient background

### Advertisement Slider
- Fixed left sidebar (w-16 to w-20)
- Vertical auto-scroll with pause on hover
- Each ad: logo/image with subtle border
- Smooth transitions between ads

---

## Accessibility
- WCAG AA contrast ratios maintained
- Focus indicators on all interactive elements (ring-2 ring-[#00adb5])
- Alt text for all images
- ARIA labels for icon buttons
- Keyboard navigation support
- Form field labels and error associations

---

## Responsive Breakpoints
- Mobile: < 768px (single column, hamburger menu)
- Tablet: 768px - 1024px (two columns where applicable)
- Desktop: > 1024px (full multi-column layouts)

**Mobile Adjustments:**
- Stack navigation items in slide-out drawer
- Advertisement slider becomes bottom banner
- Hero text sizes reduce by 30-40%
- Forms become single column
- Reduced padding/spacing (py-8 instead of py-16)