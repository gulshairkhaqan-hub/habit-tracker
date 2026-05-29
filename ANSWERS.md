# Assessment Answers

## 1. How to Run

```bash
npm install
npm run dev
```

Open http://localhost:5173. All data persists via localStorage — no backend needed.

## 2. Stack & Design Choices

**Why React + Tailwind?**

React component model makes it easy to isolate each part of the UI (HabitRow, WeekGrid, WeekNav) and keep state logic in one custom hook. Tailwind enables rapid styling without switching context — utility classes keep styles co-located with markup and eliminate CSS file sprawl.

**UI Decision 1 — Weekly grid over a calendar view:**

A grid clearly maps habits (rows) to days (columns), making completion patterns instantly scannable. A calendar view would require navigation per habit and lose the whole week at a glance benefit.

**UI Decision 2 — Today column highlight using background tint:**

Instead of a bold border which creates visual noise, a subtle indigo background tint marks today without drawing attention away from the data. It remains visible without overpowering the rest of the UI.

**Why Monday as week start?**

Monday is the standard start of the working week in most productivity contexts. Users tracking habits like exercise or study are more likely to think in Mon–Sun cycles than Sun–Sat.

## 3. Responsive & Accessibility

**At 360px mobile:**

The grid container uses overflow-x-auto so users can scroll horizontally. The habit name column is sticky so it stays visible while scrolling. Tap targets are minimum 36px. Navigation buttons are thumb-friendly.

**At 1440px desktop:**

The layout centers in a max-w-4xl container with generous padding. The grid expands naturally. Typography hierarchy is clear.

**Accessibility feature implemented:**

Every toggle button has an aria-label describing the habit and day for example Toggle Exercise for Monday May 26. The rename input has proper label association. Week navigation uses aria-live so screen readers announce week changes.

**Accessibility feature skipped:**

Full keyboard-only drag-to-reorder habits. Implementing accessible drag-and-drop with ARIA live regions and keyboard move commands would take significant extra time. It was deprioritized in favor of correct focus management and labels.

## 4. AI Usage

Kiro AI was used to build this project. The prompt was broken into 7 structured parts, each building on the previous. Modifications made:

- The completions data structure was changed from a nested object to a flat keyed object (habitId_dateKey) for O(1) lookup performance.
- The streak algorithm was verified and corrected to properly handle the case where today is unchecked — streak counts from yesterday backwards.
- Responsive grid behavior was explicitly prompted — the default output used fixed widths that broke at 360px, so sticky habit name column and overflow-x-auto were added.

## 5. Honest Gap

The streak visualization is functional but basic — it only shows a number. Given more time, I would add a color intensity system per cell similar to GitHub contribution graph to make historical patterns immediately visible without navigating back week by week. This would significantly improve the at-a-glance value of the tracker.
