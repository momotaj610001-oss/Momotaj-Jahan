# Momotaj portfolio

## Run in VS Code
1. File > Open Folder > `portfolio`.
2. Install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".

## Edit
- Photo: overwrite `assets/images/profile.webp` with your picture (5:6 crop works best).
- CV: overwrite `assets/Momotaj-CV.pdf`.
- Projects, skill percentages (sample values), social links: edit `index.html`.
- Email and WhatsApp: `index.html` and the top of `script.js`.

## GitHub
1. Create a repository named `portfolio`.
2. "Uploading an existing file": drag in everything inside this folder, then commit.
   `index.html` must be at the top level.

## Deploy
- Netlify: Add new project > import from GitHub. No build command, publish directory `.`
- Vercel: Add New > Project > import the repository. Preset "Other", no build command.

## Contact form
It opens the visitor's email app or WhatsApp; no server receives messages.
For direct delivery, connect a form service such as Formspree or Netlify Forms.
