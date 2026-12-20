# Youm-e-Quaid 2026

Static one-page event registration website. No dependencies, server code, external CDN or build process is required.

## Preview locally
Extract the ZIP. Open `index.html` in your browser, or serve the extracted folder with Python:
```sh
python -m http.server 8000
```
Visit http://localhost:8000.

## Host
Upload the **contents of the ZIP** (including the entire assets folder) to the root of your static website. Make sure `index.html` is the entry point. On a static host with build settings, leave the build command empty and set the publish directory to the extracted site root. Use HTTPS for the public site.

## Files
- `index.html` — page structure, competition cards, schedule and deadline timestamps
- `assets/css/style.css` — responsive design, graphics, and animation styles
- `assets/js/competitions.js` — module information, rules, fees, registration URLs and the optional separate reel submission URL
- `assets/js/main.js` — animations, filters, countdowns and accessible details dialogs
- `assets/images/` — original event posters used on the site
- `assets/pdfs/` — original hackathon and UI/UX competition briefs

## Update the reel submission form
Open `assets/js/competitions.js` and set `REEL_SUBMISSION_URL` to the Google Form URL when it is available. Leave the existing Reel Competition registration URL unchanged.

## Event information
- Mini Hackathon and UI/UX: Wednesday, 23 December 2026, Main Lab. Register by Tuesday, 22 December at 6 PM PKT. The full briefs also describe demos and judging on 24 December.
- Remaining competitions: Thursday, 24 December 2026, Senate Hall. Register by Wednesday, 23 December at 6 PM PKT.
- Reel submission: before 24 December, separate form to be provided.

Registration is handled by the supplied Google Forms. PDF downloads are served from the local assets folder. 
