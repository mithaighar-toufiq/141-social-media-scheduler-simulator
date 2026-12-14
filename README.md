# #141 Social Media Scheduler Simulator — Intermediate

"PostPlanner Simulator" — compose and schedule social posts in a **simulator**. It never connects to, or posts to, any real platform.

## Features
- Compose posts for simulated platforms (X/Twitter 280, Instagram 2200, LinkedIn 3000, Facebook 5000 chars) with a live character counter against the strictest selected limit
- Validation: empty text, no platform selected, over-limit text, missing/invalid/past schedule time — all with clear messages
- Month calendar view showing scheduled (dark) and published (green) posts, with month navigation and today highlighted
- Queue list sorted by time: publish-now (simulated) or delete any post; empty state when nothing is queued
- Simulated scheduler: when a post's time arrives (page open), it "publishes" into the on-page log only, clearly labelled simulated
- Posts persist in `localStorage`

## Run
Open `index.html` in any browser (works from `file://`, fully offline, no dependencies).

## Tech
Single self-contained HTML file: inline CSS + vanilla JavaScript, inline SVG logo, `localStorage` only. No network requests, no credentials.

## Honest limits
- **Nothing is ever posted for real.** There are no accounts, tokens, or API calls — "publishing" writes a line in the local log.
- The scheduler only fires while the page is open; overdue posts publish on the next tick after reopening.
- Character limits are simplified approximations of the real platforms' rules.

Built by MITHAIGHAR TOUFIQ
