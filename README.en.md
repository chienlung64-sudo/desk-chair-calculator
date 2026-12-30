# Free home-office tools

This repository provides two static tools that run in the browser. Calculation and countdown stay on the device. There is no build step, backend, or analytics.

## Tools

1. **Desk and chair height calculator** — Enter seated popliteal height and elbow-to-floor height, measured with shoes on, to estimate seat height, desk height, and whether a footrest may help when the desk is too high.  
   Use it now: https://chienlung64-sudo.github.io/desk-chair-calculator/
2. **Sit and break reminder** — Choose 30, 45, 50, 60, or a custom 5 to 120 minutes. When time is up, the page reminds you to stand, stretch, or look far away. You can download a calendar reminder with no personal data.  
   Use it now: https://chienlung64-sudo.github.io/desk-chair-calculator/sit-break-reminder/

(These URLs become public after GitHub Pages is enabled in the repository settings.)

---

# Desk & chair height calculator

Enter seated popliteal height and elbow-to-floor height, measured with shoes on, to estimate seat height, desk height, and whether a footrest may help when the desk is too high.

**Use it now:** https://chienlung64-sudo.github.io/desk-chair-calculator/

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

Local preview: from the project root run `python3 -m http.server 8080`, then open `http://localhost:8080/` and `http://localhost:8080/sit-break-reminder/`.

## Privacy and disclaimer

Calculator measurements are calculated in the browser only. They are not uploaded, and this tool does not store them.

The reminder stores only the interval and sound setting in this browser. The calendar file is downloaded by the user and contains only a repeating reminder, with no personal data.

These tools give general reference prompts. They are not medical or professional advice and do not replace a professional assessment. If you have pain, an old injury, or special needs, seek professional help.

## Related resources

- Traditional Chinese: https://chienhomeoffice.com/?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- English: https://chienhomeoffice.com/en?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Japanese: https://chienhomeoffice.com/ja?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Indonesian: https://chienhomeoffice.com/id?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Vietnamese: https://chienhomeoffice.com/vi?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Tagalog: https://chienhomeoffice.com/tl?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator

For the sit-break reminder, change `utm_campaign` to `sit-break-reminder`. Sitting and sleep notes are on each language’s `/sitting` and `/sleep` pages.

## Disclosure

The maintainer of this project also runs chienhomeoffice.com. Some links on that site are affiliate links. If you buy through those links, the maintainer may earn a commission.

## Report issues

Please use this repository’s Issues. Do not post personal data, contact details, or other sensitive information.

## License

[MIT](LICENSE) © 2026 Chien Home Office
