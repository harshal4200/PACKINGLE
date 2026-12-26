# PACKINGLE website
Run: double-click index.html (internet needed for fonts and animation), or `python3 -m http.server` then open http://localhost:8000
Deploy: drag this folder onto Netlify Drop (app.netlify.com/drop), or use GitHub Pages / Cloudflare Pages.
Photos: add assets/hero.jpg, and for products replace the bopp/stretch/bubble/box .svg illustrations with your photos (change the file name in index.html) (under 200 KB each, images you have rights to use).
Edit: product specs are in index.html; phone and email are at the top of app.js (also update the footer).
Forms: no backend. They open WhatsApp or the email app with the details filled; the visitor presses Send. Each enquiry gets a reference ID and is saved to Google Sheets once SHEET-SETUP.md is done.
