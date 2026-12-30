THEO & NOVI — SHARED WEDDING WISHES

This version stores submitted wishes online using Netlify Blobs. All visitors to the published Netlify site can see the same wishes. The list refreshes automatically about every 15 seconds.

IMPORTANT DEPLOYMENT NOTE
This version includes a Netlify Function and a dependency. It must be deployed as a Netlify project build (for example, connect the project to a Git repository, or deploy with Netlify CLI after running npm install). A simple drag-and-drop of only index.html/assets will NOT deploy the function, so shared wishes will not work that way.

Project files:
- index.html
- assets/
- functions/wishes.mjs
- package.json
- netlify.toml

For a Git-connected Netlify site:
1. Replace the site's project files with the contents of this package.
2. Commit and push the files to the connected repository.
3. Netlify will install @netlify/blobs and deploy the function.
4. Open the published site and submit a test wish. Then open the site in another phone/browser to confirm the same wish appears.

The existing wedding design, photos, video, gallery, download behavior, and 2.30 PM Holy Matrimony time are retained. Wishes are public to anyone visiting the invitation; guests should not submit private information.
