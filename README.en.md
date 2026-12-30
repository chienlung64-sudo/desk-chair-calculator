# Desk & chair height calculator

Enter seated popliteal height and elbow-to-floor height, measured with shoes on, to estimate seat height, desk height, and whether a footrest may help when the desk is too high.

**Use it now:** https://chienlung64-sudo.github.io/desk-chair-calculator/

(The URL becomes public after GitHub Pages is enabled in the repository settings.)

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

Local preview: from the project root run `python3 -m http.server 8080`, then open `http://localhost:8080/`.

## Privacy and disclaimer

Measurements are calculated in the browser only. They are not uploaded, and this tool does not store them.

The results are simplified reference values. They are not medical or professional ergonomic advice and do not replace a professional assessment. If you have pain, an old injury, or special needs, seek professional help.

## Related resources

- Traditional Chinese: https://chienhomeoffice.com/?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- English: https://chienhomeoffice.com/en?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Japanese: https://chienhomeoffice.com/ja?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Indonesian: https://chienhomeoffice.com/id?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Vietnamese: https://chienhomeoffice.com/vi?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Tagalog: https://chienhomeoffice.com/tl?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator

## Disclosure

The maintainer of this project also runs chienhomeoffice.com. Some links on that site are affiliate links. If you buy through those links, the maintainer may earn a commission.

## Report issues

Please use this repository’s Issues. Do not post personal data, contact details, or other sensitive information.

## License

[MIT](LICENSE) © 2026 Chien Home Office
