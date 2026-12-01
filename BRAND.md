# Loop brand system (v2.2)

> Minimal by design. Smart by content. Always in the loop.

Loop is an AI studio that designs, builds and brands. This file is the brand
spec for the website. Exact values live in code: colors, type scale and easing
in `app/globals.css`, and logo geometry in `lib/brand.ts`. If this file and the
code disagree, the code wins. Fix whichever one is wrong.

## Concept: always in the loop

The mark is the first "o" of **loop** with one dot riding on it. It's a real
letter, so the logo reads as a word first and a symbol second.

- **Ring:** the system we build for you. It is closed, continuous, and keeps
  running.
- **Dot:** the person or agent in the loop. It's the only orange in the logo,
  and the same dot ends every headline.

## Logo

- The wordmark is outlined from **Geist Medium**, not typed. All four letters
  sit on one baseline, and both o's are the same size and weight.
- The dot sits at **45°** on the centre of the o's stroke, with a gap cut
  around it in the background color. The dot is 1.24 × the stroke and the gap
  is 0.3 × the stroke.
- **Minimum size:** mark 16 px, wordmark 64 px wide. **Clear space:** the
  height of the "o" on every side.
- **Versions:** Ink, Paper, and Signal (mono, with an ink ring and dot).
- **Don't** recolor the ring, stretch it, tilt or bounce the letters, or set it
  in caps ("LOOP").
- In code, render it only with `<Wordmark />` / `<Mark />`.

## Color: two neutrals, one signal

| Token       | Hex       | Use                                            |
| ----------- | --------- | ---------------------------------------------- |
| Ink         | `#0A0A0B` | Dark background (default theme)                |
| Paper       | `#F1EFEA` | Light background                               |
| Signal      | `#FF4F1F` | Dot, full stops, primary buttons, cursor       |
| Signal Deep | `#C8370C` | Orange _text_ on Paper (Signal fails contrast) |

- Ink and Paper do almost all the work. Signal is for things that move or can
  be clicked, and covers **5% of a screen at most**.
- Contrast: Paper on Ink is 17.2:1, Ink on Signal is 6.0:1, Signal on Ink is
  6.0:1, and Signal Deep on Paper is 4.6:1. Signal on Paper is only 2.9:1, so
  never use it for text.
- The neutral ramps (surface, raised, line, dim, muted) for each theme are the
  semantic tokens in `globals.css`. Use those names, not hex values.

## Typography: one family, two tones

- **Geist** (500) for headings, **Geist** (400) for body, **Geist Mono** (400)
  for labels and data. No other typefaces, no italics, no serif.
- **Headlines** have a lead phrase (2–5 words) in full color and the rest in
  **Dim** at the same size and weight. Every headline ends on the **Signal
  stop**, the orange dot from the logo.
- Emphasis comes from tone, never style.
- **Labels:** mono, uppercase, 12 px, +4% tracking. Use them for chapter
  numbers, meta bars, the clock, tags and stats.
- **Body:** 16 px / 1.55 with a 62ch max width. **Lead:** 20 px / 1.45.
- Display tracking is tight (about −5.5%). The scale is the `display-*`
  utilities.

## Motion: draw, orbit, reveal

Every animation is one of these three moves:

- **Draw:** on page load, the ring draws itself, then the dot drops in.
- **Orbit:** an ambient loop where the dot travels the o in 9 s.
- **Reveal:** on scroll, lines rise in with an 80 ms stagger.

Timing and easing:

| Easing                       | Curve                          | Used for             |
| ---------------------------- | ------------------------------ | -------------------- |
| Ease out (`out-expo`)        | `cubic-bezier(.16, 1, .3, 1)`  | Reveals, hovers      |
| Ease in-out (`in-out-quart`) | `cubic-bezier(.65, 0, .35, 1)` | Page wipe, ring draw |

Durations are 150 ms for hover, 600 ms for reveal, 900 ms for wipe and 9000 ms
for orbit. **Reduced motion** turns off smooth scroll and the custom cursor
and shows a static mark.

## Voice: say less, ship more

The traits are minimal, smart, bold and modern. Write like a senior engineer
explaining their work to a founder: short sentences, concrete nouns, no hype.
Write "Loop" in sentences and the lowercase "loop" only as the logo.

| Do                                           | Don't                                          |
| -------------------------------------------- | ---------------------------------------------- |
| We ship agents that run in production.       | Unlock the transformative power of next-gen AI |
| Two-week prototype. Then we decide together. | A holistic, synergistic discovery journey      |
| Brand, product and AI. One team.             | Your one-stop shop for all things digital!     |
| Got an idea? Let's close the loop.           | Contact us today to learn more                 |

No emoji, no exclamation marks, and no placeholder copy.
