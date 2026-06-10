# Carmica Paint Health Score — Lead Magnet

A zero-dependency, self-contained interactive quiz that qualifies car owners and captures leads for Carmica Auto Detail.

## Files

- **`carmica-score.html`** — Standalone page. Open in browser directly or embed in a route.
- **`carmica-score-embed.js`** — Widget version. Inject into any existing page via `<div id="carmica-score-widget">`.
- **`README.md`** — This file.

## Features

- ✅ 5-step quiz with progress bar and back button
- ✅ Smart scoring: 100-point scale with weighted penalties
- ✅ Personalized recommendations (up to 3, prioritized by urgency)
- ✅ Animated SVG score ring on result screen
- ✅ WhatsApp CTA with dynamic score injection
- ✅ Silent lead capture (POST to your endpoint)
- ✅ Mobile-first responsive design
- ✅ Google Fonts (Poppins) + zero external JS libraries
- ✅ Retake button for another quiz

## Setup

### Option A: Standalone Page

1. Replace `91XXXXXXXXXX` in the CONFIG block at the top of `carmica-score.html` with your actual WhatsApp number (with country code).
2. (Optional) Change `LEAD_ENDPOINT` from `/api/leads/score` to your actual backend endpoint.
3. Open `carmica-score.html` in a browser or deploy to your server.

**URL deployment:**
- Place `carmica-score.html` on your web server at `/lead-magnet/score` (or any route).
- Link to it from your site with `<a href="/lead-magnet/score">Quiz</a>`.

### Option B: Embedded Widget

1. Add the target div to your existing page:
   ```html
   <div id="carmica-score-widget"></div>
   ```

2. (Optional) Configure before loading the script:
   ```html
   <script>
       window.carmicaScoreConfig = {
           WHATSAPP: '91XXXXXXXXXX',     // Required
           LEAD_ENDPOINT: '/api/leads/score',
           STUDIO_NAME: 'Carmica Auto Detail',
           CITY: 'Pune'
       };
   </script>
   ```

3. Load the embed script:
   ```html
   <script src="carmica-score-embed.js"></script>
   ```

**React integration example:**
```jsx
useEffect(() => {
    window.carmicaScoreConfig = { WHATSAPP: '919876543210' };
    const script = document.createElement('script');
    script.src = '/carmica-score-embed.js';
    document.body.appendChild(script);
}, []);

return <div id="carmica-score-widget" />;
```

## Scoring System

**Base:** 100 points

**Deductions:**
- **Age:** new=0, 1–3 yrs=-5, 3–6 yrs=-15, 6+ yrs=-25
- **Parking:** garage=0, shade=-5, open=-15, road=-12
- **Paint:** perfect=0, minor=-10, chips=-20, dull=-18
- **Wash:** pro=0, hand=-12, auto=-15, self=-8
- **Goal:** no impact on score (info only)

**Final score:** clamped between 10 and 100

**Grades:**
- 80–100: "Your car is in excellent shape"
- 60–79: "Good condition, real risk ahead"
- 40–59: "Your paint needs attention now"
- 0–39: "Significant damage — act before it compounds"

## Lead Capture

On quiz completion, the widget fires a **silent POST** to `CONFIG.LEAD_ENDPOINT`:

```json
{
  "age": "3to6",
  "park": "open",
  "paint": "minor",
  "wash": "hand",
  "goal": "resale",
  "score": 62,
  "timestamp": "2026-05-31T10:30:00.000Z"
}
```

**Important:**
- POST is fire-and-forget — errors are silently caught.
- User sees results **regardless** of POST success.
- No cookies, analytics, or tracking — purely lead capture.

## Backend Integration

Create an endpoint that receives the POST above. Example (Node.js + Express):

```javascript
app.post('/api/leads/score', express.json(), async (req, res) => {
  const { age, park, paint, wash, goal, score, timestamp } = req.body;

  // Validate
  if (typeof score !== 'number' || score < 10 || score > 100) {
    return res.status(400).json({ error: 'Invalid score' });
  }

  // Store
  try {
    await db.leads.create({
      source: 'paint_health_quiz',
      age,
      park,
      paint,
      wash,
      goal,
      score,
      timestamp: new Date(timestamp),
      createdAt: new Date()
    });

    // Trigger CRM sync, notification, etc.
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Lead save error:', err);
    res.status(500).json({ error: 'Failed to save lead' });
  }
});
```

## Configuration

Edit the `CONFIG` object at the top of `carmica-score.html` or pass `window.carmicaScoreConfig` before loading the embed script.

| Key | Default | Purpose |
|-----|---------|---------|
| `WHATSAPP` | `91XXXXXXXXXX` | WhatsApp number (country code + number, no spaces) |
| `LEAD_ENDPOINT` | `/api/leads/score` | POST endpoint for lead capture |
| `STUDIO_NAME` | `Carmica Auto Detail` | Name in WhatsApp message |
| `CITY` | `Pune` | City name (for future use) |

## Design Tokens

- **Primary accent:** `#B85C00` (burnt orange)
- **Background:** `#f9f8f6` (off-white)
- **Card border:** `#E8E3DC` (light beige)
- **Font:** Poppins (weights 400, 500)
- **Mobile breakpoint:** 640px

All styles are scoped to the quiz container and `#carmica-score-widget` to avoid conflicts with host page CSS.

## Customization

### Change accent color

Replace `#B85C00` with your brand color:

**In `carmica-score.html`:**
```css
.btn-primary { background: #YOUR_COLOR; }
.rec-priority.critical { color: #YOUR_COLOR; }
.score-text { color: #YOUR_COLOR; }
#score-circle { stroke: #YOUR_COLOR; }
```

**In `carmica-score-embed.js`:**
Search for `#B85C00` and replace.

### Modify questions or options

**In `carmica-score.html`, under "Step 1–5":**
```html
<div class="option" data-value="new">Under 1 year</div>
```

Change the text and `data-value`. Then update the corresponding deduction in the `SCORING` object:

```javascript
const SCORING = {
    age: { new: 0, /* ... */ },
    // ...
};
```

### Add or remove recommendations

Edit the `RECOMMENDATIONS` array. Each recommendation has:
- `condition` — function that checks `answers` object
- `priority` — `'CRITICAL'`, `'HIGH'`, or `'MAINTAIN'`
- `title` — short headline
- `body` — recommendation text

```javascript
{
    condition: (a) => a.age === 'new',
    priority: 'HIGH',
    title: 'Protect early',
    body: 'Your new car is the perfect time to apply PPF...'
}
```

## Testing

### Standalone page

1. Open `carmica-score.html` in a browser.
2. Go through all 5 steps.
3. Verify score ring animates.
4. Check browser console Network tab for POST to `LEAD_ENDPOINT`.
5. Click "Book free inspection" — should open WhatsApp.

### Embed widget

1. Create a test HTML file:
   ```html
   <!DOCTYPE html>
   <html>
   <head>
       <style>body { font-family: sans-serif; }</style>
   </head>
   <body>
       <h1>Test Page</h1>
       <div id="carmica-score-widget"></div>
       <script>
           window.carmicaScoreConfig = { WHATSAPP: '919876543210' };
       </script>
       <script src="carmica-score-embed.js"></script>
   </body>
   </html>
   ```
2. Open in browser and test as above.

### Network capture

Open DevTools → Network tab. Complete the quiz and watch for:
- **POST request** to `CONFIG.LEAD_ENDPOINT`
- **Payload** with all 5 answers, score, and timestamp
- **Status 200** (or 500 if endpoint doesn't exist yet — that's OK, POST fails silently)

## FAQ

**Q: Can I embed this on a React page?**  
A: Yes. Add a `<div id="carmica-score-widget">` and load `carmica-score-embed.js` via a useEffect hook (see React integration example above).

**Q: What if the backend endpoint is down?**  
A: The user still sees their results. The POST fails silently. No error message is shown.

**Q: Can I send email instead of WhatsApp?**  
A: You'd need to modify the CTA button. Replace the WhatsApp link with a form POST to your backend that sends email.

**Q: Does this use cookies or analytics?**  
A: No. Only the lead POST to your endpoint. No GTM, GA, or third-party tracking.

**Q: Can I use this as a Vercel Edge Function?**  
A: Yes. Just serve the HTML file as a static asset or route.

## File Sizes

- `carmica-score.html` — ~18 KB (minified: ~12 KB)
- `carmica-score-embed.js` — ~16 KB (minified: ~10 KB)
- Total with no external JS/CSS dependencies

## License

Built for Carmica Auto Detail. Modify as needed.

---

**Support:** For issues or feature requests, contact the Carmica tech team.
