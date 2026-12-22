# Yuvraj Singh Dodiya — Portfolio

Pure HTML, CSS and vanilla JavaScript. No build step needed.

## Structure
index.html, about.html, projects.html, contact.html
css/style.css   (all styling, colors are variables at the top)
js/main.js      (nav, typing, cursor, tilt, background, form validation)
assets/images/profile.jpg
assets/resume/  (put Yuvraj-Singh-Dodiya-Resume.pdf here)

## Run locally
VS Code: install the "Live Server" extension, right-click index.html, "Open with Live Server".
Or: `npx serve .`  /  `python -m http.server 8000` and open http://localhost:8000

## Things to edit
1. Resume: add assets/resume/Yuvraj-Singh-Dodiya-Resume.pdf
2. GitHub: search for data-placeholder="github" in all 4 HTML files and replace href="#" with your profile URL
3. Projects: edit the placeholder cards in projects.html (and set Live demo / Source code links)
4. About: fill the two dashed education entries and skill cards, or delete them
5. Contact form: create a free form at formspree.io, paste the endpoint into FORM_ENDPOINT in js/main.js

## Deploy free
GitHub Pages: push the folder to a repo, Settings > Pages > Deploy from branch > main / root.
Netlify: drag the folder onto app.netlify.com/drop.
Vercel: import the repo, framework preset "Other".
