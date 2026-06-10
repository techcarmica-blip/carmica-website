# Carmica Lead Magnets — Implementation Plan
**Stack: React (Static) | No Backend | Claude Code Friendly**

---

## Ground Rules

- Zero backend. Everything runs in the browser.
- Claude API calls made directly from the frontend (API key in `.env`)
- WhatsApp CTAs replace all form submissions / email capture
- Each lead magnet is a self-contained React component — drop into any page
- State lives in `localStorage` where persistence is needed
- all constants are in a file - phone number, address, whatsapp number , insta etc.

---

## Tech Stack Per Magnet

| Need | Solution | Cost |
|---|---|---|
| AI responses | Anthropic API (direct from browser) | Pay per use |
| WhatsApp redirect | `wa.me` deep link | Free |
| PDF download | `jspdf` npm package | Free |
| Charts/visuals | `recharts` npm package | Free |
| State | `localStorage` + React `useState` | Free |
| Styling | Tailwind CSS (already in most React setups) | Free |

---

## Environment Setup

```bash
# .env file at project root
VITE_ANTHROPIC_API_KEY=your_key_here

# In component
const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY
```

> ⚠️ Note: API key will be visible in browser. Acceptable for MVP.
> For production, move to a simple Cloudflare Worker proxy (free tier).

---

## Lead Magnet 1 — Quote Calculator

**File:** `src/components/leadmagnets/QuoteCalculator.jsx`

**What it does:**
User picks car size + service → instant price range shown → WhatsApp CTA to book.

**Zero AI needed. Pure logic.**

### Component Structure

```
QuoteCalculator/
  ├── Step 1: Car Type Selector (Hatchback / Sedan / SUV / Luxury)
  ├── Step 2: Service Selector (cards with icons)
  ├── Step 3: Price Display (animated reveal)
  └── CTA: "Book on WhatsApp" button
```

### Data Shape

```js
const PRICING = {
  hatchback: {
    daily_driver: { min: 499, max: 899, duration: '45 min' },
    executive_clean: { min: 1999, max: 2499, duration: '3 hrs' },
    carmica_shield: { min: 12000, max: 16000, duration: '2 day' },
    showroom_finish: { min: 28000, max: 35000, duration: '2 days' },
  },
  sedan: { ... },
  suv: { ... },
  luxury: { ... },
}
```

### WhatsApp CTA Logic

```js
const handleBook = () => {
  const msg = `Hi Carmica! I'd like to book ${selectedService} 
  for my ${carType}. Estimated budget: ₹${price.min}–₹${price.max}`
  window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(msg)}`)
}
```

### Claude Code Prompt to Build This

```
Create a React component QuoteCalculator.jsx with:
- Car type selector: Hatchback, Sedan, SUV, Luxury (icon cards)
- Service selector: 4 tiers with names and descriptions  
- Animated price reveal using useState
- WhatsApp book button that pre-fills message
- Pricing data object with min/max ranges
- Tailwind CSS styling, dark theme, orange accent color
- No backend, no forms, no email capture
```

**Effort:** 1–2 hours with Claude Code
**Placement:** Homepage hero section, Pricing page

---

## Lead Magnet 2 — Car Health Score Quiz

**File:** `src/components/leadmagnets/CarHealthQuiz.jsx`

**What it does:**
7 questions about the car → weighted score calculated → grade + recommendation shown → WhatsApp CTA.

**Zero AI needed. Pure logic.**

### Component Structure

```
CarHealthQuiz/
  ├── Intro screen (hook + start button)
  ├── Question flow (one at a time, progress bar)
  ├── Score calculation (weighted logic)
  ├── Result screen (grade + what it means)
  └── CTA: "Book Free Inspection on WhatsApp"
```

### Questions & Weights

```js
const QUESTIONS = [
  {
    id: 'age',
    text: 'How old is your car?',
    options: [
      { label: 'Under 1 year', score: 10 },
      { label: '1–3 years', score: 8 },
      { label: '3–6 years', score: 5 },
      { label: '6+ years', score: 2 },
    ]
  },
  {
    id: 'last_wash',
    text: 'When was the last proper interior clean?',
    options: [
      { label: 'This month', score: 10 },
      { label: '1–3 months ago', score: 6 },
      { label: '3–6 months ago', score: 3 },
      { label: "Can't remember", score: 0 },
    ]
  },
  // ... 5 more questions: parking, swirls, water beading, 
  //     odor, last ceramic/wax
]
```

### Score Grading

```js
const getGrade = (score) => {
  if (score >= 80) return {
    grade: 'A', label: 'Well Maintained',
    color: 'green',
    rec: 'Monthly maintenance wash to keep it this way',
    service: 'Daily Driver — ₹799'
  }
  if (score >= 60) return {
    grade: 'B', label: 'Needs Attention',
    color: 'yellow',
    rec: 'Interior detailing + exterior polish recommended',
    service: 'Executive Clean — ₹2,499'
  }
  if (score >= 40) return {
    grade: 'C', label: 'Moderate Neglect',
    color: 'orange',
    rec: 'Paint correction + deep interior clean',
    service: 'Custom Package — get a free quote'
  }
  return {
    grade: 'D', label: 'Needs Immediate Care',
    color: 'red',
    rec: 'Full restoration detail — your car can still be saved',
    service: 'Showroom Finish — ₹35,000+'
  }
}
```

### localStorage Persistence

```js
// Save result so returning visitors see their score
useEffect(() => {
  const saved = localStorage.getItem('carmica_health_score')
  if (saved) setResult(JSON.parse(saved))
}, [])

const saveResult = (result) => {
  localStorage.setItem('carmica_health_score', JSON.stringify(result))
}
```

### Claude Code Prompt to Build This

```
Create a React component CarHealthQuiz.jsx:
- Multi-step quiz with progress bar (1 question at a time)
- 7 questions with 4 options each, each option has a score value
- Weighted total score (0–100)
- Result screen with grade (A/B/C/D), color coding, recommendation
- Save result to localStorage
- WhatsApp CTA pre-filled with their grade and recommendation
- Smooth slide transition between questions
- Tailwind CSS, dark theme, orange/amber accent
```

**Effort:** 2–3 hours with Claude Code
**Placement:** Dedicated `/health-check` page, popup on exit intent

---

## Lead Magnet 3 — "What Does My Car Need?" Tool

**File:** `src/components/leadmagnets/CarNeedsRecommender.jsx`

**What it does:**
Symptom checkbox selector → instant service recommendation with explanation → WhatsApp CTA.

**Zero AI needed. Rule-based logic.**

### Component Structure

```
CarNeedsRecommender/
  ├── Symptom checklist (multi-select checkboxes with icons)
  ├── Real-time recommendation panel (updates as boxes checked)
  └── CTA: WhatsApp with pre-filled symptoms + recommendation
```

### Symptoms & Mapping

```js
const SYMPTOMS = [
  { id: 'swirl', label: 'Swirl marks visible in sunlight', icon: '🌀',
    triggers: ['paint_correction'] },
  { id: 'water', label: "Water doesn't bead on hood anymore", icon: '💧',
    triggers: ['ceramic', 'wax_sealant'] },
  { id: 'smell', label: 'Interior smells musty or stale', icon: '👃',
    triggers: ['interior_deep'] },
  { id: 'headlights', label: 'Headlights look yellow/cloudy', icon: '💡',
    triggers: ['headlight_restore'] },
  { id: 'spots', label: 'White water spots that won't wipe off', icon: '⚪',
    triggers: ['paint_correction', 'decontamination'] },
  { id: 'seats', label: 'Seat stains or sticky surfaces', icon: '🪑',
    triggers: ['interior_deep'] },
  { id: 'scratch', label: 'Light scratches on body panels', icon: '✏️',
    triggers: ['paint_correction'] },
  { id: 'dull', label: 'Paint looks dull, no shine', icon: '😐',
    triggers: ['polish', 'ceramic'] },
]

const SERVICES = {
  paint_correction: {
    name: 'Paint Correction',
    desc: 'Removes swirls, light scratches, oxidation. Restores factory gloss.',
    price: '₹4,000 – ₹12,000',
    urgency: 'high'
  },
  ceramic: {
    name: 'Ceramic Coating',
    desc: 'Hydrophobic protection for 2–5 years. Reduces washing effort by 60%.',
    price: '₹12,000 – ₹22,000',
    urgency: 'medium'
  },
  interior_deep: {
    name: 'Interior Deep Clean',
    desc: 'Shampoo seats, sanitize surfaces, deodorize. Like new inside.',
    price: '₹1,500 – ₹3,500',
    urgency: 'high'
  },
  headlight_restore: {
    name: 'Headlight Restoration',
    desc: 'Removes yellowing, restores clarity. Safety + aesthetics.',
    price: '₹600 – ₹1,200',
    urgency: 'medium'
  },
  // ... more services
}
```

### Real-time Update Logic

```js
const getRecommendations = (checkedSymptoms) => {
  const triggered = new Set()
  checkedSymptoms.forEach(symptomId => {
    const symptom = SYMPTOMS.find(s => s.id === symptomId)
    symptom?.triggers.forEach(t => triggered.add(t))
  })
  return [...triggered].map(id => SERVICES[id])
}
```

### Claude Code Prompt to Build This

```
Create CarNeedsRecommender.jsx:
- Grid of symptom checkboxes with emoji icons, multi-select
- Right panel updates live as symptoms are checked
- Shows recommended services with price range and urgency badge
- If 0 symptoms: show "Your car sounds healthy — book a free check anyway"
- If 3+ symptoms: show "Bundle discount available" message
- WhatsApp CTA with symptom list pre-filled
- Tailwind, 2-column layout on desktop, stacked on mobile
```

**Effort:** 2 hours with Claude Code
**Placement:** `/services` page, inline between service listings

---

## Lead Magnet 4 — Ceramic Coating ROI Calculator

**File:** `src/components/leadmagnets/CeramicROICalculator.jsx`

**What it does:**
User inputs car value, wash frequency, years of ownership → calculator shows cost of NOT getting ceramic vs. cost of ceramic → break-even shown → WhatsApp CTA.

**Zero AI needed. Math logic.**

### Component Structure

```
CeramicROICalculator/
  ├── Input sliders (car value, washes/month, years planned)
  ├── Results panel (animated number counters)
  │   ├── Without ceramic: total spend + paint depreciation
  │   ├── With ceramic: one-time cost + reduced maintenance
  │   └── Break-even month highlighted
  └── CTA: "Get your ceramic quote on WhatsApp"
```

### Calculation Logic

```js
const calculate = ({ carValue, washesPerMonth, yearsOwning, ceramicCost }) => {

  // Without ceramic
  const washCostPerMonth = washesPerMonth * 400 // avg ₹400/wash
  const totalWashCost = washCostPerMonth * 12 * yearsOwning
  const paintDepreciation = carValue * 0.08 * yearsOwning // 8% paint value loss/yr without protection
  const totalWithout = totalWashCost + paintDepreciation

  // With ceramic
  const reducedWashes = washesPerMonth * 0.4 // 60% reduction
  const reducedWashCost = reducedWashes * 400 * 12 * yearsOwning
  const totalWith = ceramicCost + reducedWashCost

  // Break-even
  const monthlySaving = washCostPerMonth - (reducedWashes * 400)
  const breakEvenMonths = Math.ceil(ceramicCost / monthlySaving)

  return {
    totalWithout: Math.round(totalWithout),
    totalWith: Math.round(totalWith),
    savings: Math.round(totalWithout - totalWith),
    breakEvenMonths,
    roi: Math.round(((totalWithout - totalWith) / ceramicCost) * 100)
  }
}
```

### Inputs

```js
// Sliders with live update
Car Value: ₹3L – ₹50L (slider)
Washes per month: 1–8 (stepper)
Years planning to keep: 1–5 (stepper)
Ceramic package: ₹10,000 / ₹16,000 / ₹22,000 (radio select)
```

### WhatsApp CTA

```js
const msg = `Hi! I used your ROI calculator.
My car value: ₹${carValue}
Result: Ceramic saves me ₹${result.savings} over ${yearsOwning} years
Break-even in ${result.breakEvenMonths} months
Can I get a quote for ceramic coating?`
```

### Claude Code Prompt to Build This

```
Create CeramicROICalculator.jsx:
- 4 inputs: car value (range slider ₹3L-50L), 
  washes/month (1-8 stepper), years (1-5 stepper), 
  ceramic tier (3 radio options)
- Live calculation on every input change
- Results section: 3 stat cards (Without / With / You Save)
- Animated number count-up when results change (CSS animation)
- Bar chart comparing total 3-year costs (use recharts)
- Break-even badge: "You break even in X months"
- WhatsApp CTA with pre-filled calculation summary
- Tailwind, clean financial dashboard look
```

**Effort:** 3 hours with Claude Code
**Placement:** `/ceramic-coating` page, above the fold

---

## Lead Magnet 5 — AI Detailing Advisor (Claude-Powered)

**File:** `src/components/leadmagnets/AIAdvisor.jsx`

**What it does:**
Chat widget where visitor asks any car care question → Claude answers with expertise + Carmica context → after 2 exchanges, soft CTA to WhatsApp.

**Uses Anthropic API directly from browser.**

### Component Structure

```
AIAdvisor/
  ├── Chat bubble UI (messages list)
  ├── Input box + send button
  ├── Typing indicator
  ├── Auto-scroll to latest message
  └── CTA card after 2nd AI response
```

### API Call

```js
const askAdvisor = async (userMessage, chatHistory) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      system: `You are Carmica's expert auto detailing advisor in Pune, India. 
You give honest, specific advice about car care, detailing, ceramic coating, 
PPF, paint correction. You know Pune's climate (high humidity, monsoon, dust).
Answer in 3-4 sentences max. Be direct and helpful.
Mention Carmica naturally only when relevant, never pushy.
Prices in INR. Cars common in India (Maruti, Hyundai, Tata, Honda, etc).`,
      messages: [
        ...chatHistory,
        { role: 'user', content: userMessage }
      ]
    })
  })
  const data = await response.json()
  return data.content[0].text
}
```

### CTA Trigger Logic

```js
// After 2nd AI response, show WhatsApp CTA card
const [exchangeCount, setExchangeCount] = useState(0)

// In message handler:
if (exchangeCount >= 2) {
  setMessages(prev => [...prev, {
    type: 'cta',
    text: 'Want Carmica to look at your car? Free inspection, no obligation.'
  }])
}
```

### Starter Prompts (Shown Before User Types)

```js
const STARTERS = [
  "Is ceramic coating worth it for a 2022 Creta?",
  "How do I remove water spots that won't wipe off?",
  "PPF vs ceramic — which should I get?",
  "How often should I wash my car in Pune?",
]
```

### localStorage Chat Persistence

```js
// Persist chat so returning visitors see history
useEffect(() => {
  const saved = localStorage.getItem('carmica_chat')
  if (saved) setMessages(JSON.parse(saved))
}, [])

useEffect(() => {
  localStorage.setItem('carmica_chat', JSON.stringify(messages))
}, [messages])
```

### Claude Code Prompt to Build This

```
Create AIAdvisor.jsx:
- Chat bubble UI (user right, AI left, different colors)
- Fetch Anthropic API on send (key from import.meta.env.VITE_ANTHROPIC_API_KEY)
- System prompt: Carmica detailing expert in Pune, 3-4 sentence answers
- Typing indicator (animated dots) while waiting
- 4 starter prompt chips shown before first message
- After 2nd AI reply, inject a WhatsApp CTA card into chat
- Save messages to localStorage, restore on mount
- Max 10 messages then show "Continue on WhatsApp" full CTA
- Tailwind, dark chat theme, orange send button
- anthropic-dangerous-direct-browser-access: true header required
```

**Effort:** 3–4 hours with Claude Code
**Placement:** Floating widget (bottom right, all pages) OR `/ask` page

---

## File Structure — Full Picture

```
src/
└── components/
    └── leadmagnets/
        ├── QuoteCalculator.jsx       ← LM1
        ├── CarHealthQuiz.jsx         ← LM2
        ├── CarNeedsRecommender.jsx   ← LM3
        ├── CeramicROICalculator.jsx  ← LM4
        ├── AIAdvisor.jsx             ← LM5
        └── index.js                  ← exports all
```

---

## Placement Map

| Page | Lead Magnet |
|---|---|
| `/` Homepage | Quote Calculator (hero), AI Advisor (float) |
| `/services` | Car Needs Recommender (inline) |
| `/ceramic-coating` | ROI Calculator (above fold), AI Advisor |
| `/health-check` | Car Health Quiz (full page) |
| All pages | AI Advisor floating widget |

---

## WhatsApp Number Setup

```js
// src/config/carmica.js — one place to update
export const WHATSAPP = {
  number: '91XXXXXXXXXX', // replace with real number
  baseUrl: (msg) => `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(msg)}`
}
```

Import and use in every component. Change number once, updates everywhere.

---

## Build Order (With Claude Code)

| Week | Task | Hours Est. |
|---|---|---|
| Day 1 | Setup `.env`, install deps (`recharts`, `jspdf`), create file structure | 1 hr |
| Day 2 | Build LM1 — Quote Calculator | 2 hrs |
| Day 3 | Build LM2 — Car Health Quiz | 3 hrs |
| Day 4 | Build LM3 — Car Needs Recommender | 2 hrs |
| Day 5 | Build LM4 — Ceramic ROI Calculator | 3 hrs |
| Day 6 | Build LM5 — AI Advisor widget | 4 hrs |
| Day 7 | Wire into pages, mobile QA, WhatsApp number live | 2 hrs |

**Total: ~17 hours of Claude Code sessions**

---

## Claude Code Session Pattern (Repeat for Each LM)

```bash
# Start each session like this
claude

# Then paste the prompt from each LM above
# Let it build the full component
# Then iterate:
"Make the mobile layout stack vertically"
"Add loading state to the send button"  
"Change accent color to #FF6B00"
"Pre-fill WhatsApp with [specific message format]"
```

---

## Dependencies to Install

```bash
npm install recharts        # For ROI Calculator bar chart
npm install jspdf           # If you add PDF download later
# Everything else: React built-ins + Tailwind (assumed installed)
```

---

## API Cost Estimate (LM5 Only)

| Usage | Tokens/session | Cost |
|---|---|---|
| 1 visitor, 5 messages | ~800 tokens | ~₹0.05 |
| 100 visitors/day | ~80,000 tokens | ~₹5/day |
| 1,000 visitors/day | ~800,000 tokens | ~₹50/day |

**Effectively free at Carmica's current traffic level.**

---

## Done. Ship It.

> *"Don't wait for perfect. Launch LM1 and LM5 this week.
> The calculator tells them what it costs.
> The AI tells them why you're the expert.
> That's 80% of the conversion work done."*
```
