# Free home-office tools

This repository provides three static tools that run in the browser. Calculation, countdown, and printable sheets stay on the device. There is no build step, backend, or analytics. The home page is the tool launcher.

## Tools

Home: https://chienlung64-sudo.github.io/desk-chair-calculator/

1. **Desk and chair height calculator** — Enter seated popliteal height and elbow-to-floor height, measured with shoes on, to estimate seat height, desk height, and whether a footrest may help when the desk is too high.  
   Use it now: https://chienlung64-sudo.github.io/desk-chair-calculator/calculator/
2. **Sit and break reminder** — Choose 30, 45, 50, 60, or a custom 5 to 120 minutes. When time is up, the page reminds you to stand, stretch, or look far away. You can download a calendar reminder with no personal data.  
   Use it now: https://chienlung64-sudo.github.io/desk-chair-calculator/sit-break-reminder/
3. **Printable planner and coloring pages** — Choose a weekly planner, daily to-do, 30-day habit tracker, water / stand-up / break tracker, or original coloring page. Preview, then print A4 or Letter, or save as PDF.  
   Use it now: https://chienlung64-sudo.github.io/desk-chair-calculator/printables/

(These URLs become public after GitHub Pages is enabled in the repository settings.)

---

# Desk & chair height calculator

Enter seated popliteal height and elbow-to-floor height, measured with shoes on, to estimate seat height, desk height, and whether a footrest may help when the desk is too high.

**Use it now:** https://chienlung64-sudo.github.io/desk-chair-calculator/calculator/

## Features

- Suggested seat height is about the same as popliteal height
- Suggested desk height is about the same as seated elbow-to-floor height
- Optional current desk height: if the desk is higher, raise the chair and use a matching footrest; if it is lower, raise the desk
- Centimetre / inch toggle
- Empty, negative, or out-of-range values show an error and produce no result
- Static pages in Traditional Chinese, English, Japanese, Indonesian, Vietnamese, and Tagalog
- Calculation stays in the browser; no build step, backend, or analytics

## How to use

1. Wear the shoes you usually work in, and sit upright.
2. Measure popliteal height: straight down from the bend behind the knee to the floor.
3. Measure elbow-to-floor height: elbow near 90 degrees, from the underside of the elbow to the floor.
4. Optionally enter your current desk height.
5. Press Calculate. Use Reset to clear the fields.

See [docs/formula.md](docs/formula.md) for the formula and accepted ranges.

Local tests:

```bash
node tests/calculator.test.js
```

---

# Sit and break reminder

Set an interval, start the countdown, and get a reminder to stand up, stretch, or look far away.

**Use it now:** https://chienlung64-sudo.github.io/desk-chair-calculator/sit-break-reminder/

## Features

- Presets for 30, 45, 50, and 60 minutes, plus a custom 5 to 120 minutes
- Start, pause, resume, and reset
- On-screen reminder with a short stretch or look-away tip when time is up
- Sound off by default, with a manual toggle
- Remaining time is computed from an end timestamp and corrected when the page becomes visible again
- Notification permission is requested only after a tap; the on-screen reminder still appears if notifications are unavailable
- Downloadable recurring `.ics` calendar reminder with no personal data
- Interval and sound preferences stored in localStorage, with a clear button
- Static pages in six languages

Phone lock screens and backgrounded browsers may delay page reminders. For a steadier reminder, use the calendar export.

See [sit-break-reminder/docs/timing.md](sit-break-reminder/docs/timing.md) for the timing and calendar notes.

Local tests:

```bash
node sit-break-reminder/tests/timer.test.js
```

---

# Printable planner and coloring pages

Choose a template and paper size, preview the sheet, then print or save as PDF. Made for parents and teachers who need blank practice pages.

**Use it now:** https://chienlung64-sudo.github.io/desk-chair-calculator/printables/

## Features

- Weekly planner, daily to-do, 30-day habit tracker, and water / stand-up / break tracker
- Original coloring pages: mandala, geometric, flower, and star patterns drawn as SVG in code
- A4 or Letter; print from the browser or save as PDF
- Label language can differ from the page language; optional title
- No third-party images, fonts, or clip art; system fonts only
- Preferences can stay in localStorage, with a clear button
- Static pages in six languages
- Each printed page ends with a short footer in the chosen label language

See [printables/docs/templates.md](printables/docs/templates.md) for template and pattern notes.

## Usage terms

Generated planners and coloring pages are for home and your own classroom use only. Do not resell, upload, or share the files. Not for paid courses, cram schools, or tutoring centers.

The code is MIT-licensed. MIT covers the code, not the terms for printed output.

Local tests:

```bash
node printables/tests/printables.test.js
```

Local preview: from the project root run `python3 -m http.server 8080`, then open `http://localhost:8080/`, `http://localhost:8080/calculator/`, `http://localhost:8080/sit-break-reminder/`, and `http://localhost:8080/printables/`.

## Privacy and disclaimer

Calculator measurements are calculated in the browser only. They are not uploaded, and this tool does not store them.

The reminder stores only the interval and sound setting in this browser. The calendar file is downloaded by the user and contains only a repeating reminder, with no personal data.

Planner sheets and coloring pages are created on the device. Preferences stay in this browser and are not uploaded.

These tools give general reference prompts. They are not medical or professional advice and do not replace a professional assessment. If you have pain, an old injury, or special needs, seek professional help. The planner and coloring pages are also not educational or professional advice.

## Related resources

- Traditional Chinese: https://chienhomeoffice.com/?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- English: https://chienhomeoffice.com/en?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Japanese: https://chienhomeoffice.com/ja?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Indonesian: https://chienhomeoffice.com/id?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Vietnamese: https://chienhomeoffice.com/vi?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Tagalog: https://chienhomeoffice.com/tl?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator

For the sit-break reminder, change `utm_campaign` to `sit-break-reminder`. For the printable planner, change `utm_campaign` to `printables`. Each language’s `/sitting` and `/sleep` pages are sitting and sleep product picks.

## Disclosure

The pages linked here contain affiliate links. If you buy through them, I may earn a commission. Specs and prices are as shown on each product page.

## Report issues

Please use this repository’s Issues. Do not post personal data, contact details, or other sensitive information.

## License

Code: [MIT](LICENSE) © 2026 Chien Home Office

MIT covers the code only. Printed files from the planner and coloring-page generator stay under the usage terms above.
