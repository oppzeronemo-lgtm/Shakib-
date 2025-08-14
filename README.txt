Gantt — Google Sheets (Netlify Proxy)
=======================================

This bundle lets you host a live Gantt that reads Google Sheets as CSV,
without CORS problems or sign-in prompts, using a Netlify Function.

Files
-----
- index.html                     -> Viewer UI (paste your Google Sheets share link)
- netlify/functions/fetch-csv.js -> Serverless CSV proxy (tries export/publish/gviz)
- netlify.toml                   -> Netlify config

Deploy (Permanent URL)
----------------------
1) Put these files in a new GitHub repo (or a local folder).
2) Go to Netlify → New site from Git → pick your repo.
   - Or: Netlify CLI -> `ntl deploy --prod` from this folder.
3) After deploy, open your site URL (e.g., https://your-site.netlify.app).

Connect your Sheet
------------------
1) Open the site.
2) Paste your Google Sheets **share link** like:
   https://docs.google.com/spreadsheets/d/FILE_ID/edit#gid=1463166744
3) Click "Save URL" → the page calls the Netlify Function:
   /.netlify/functions/fetch-csv?url=YOUR_LINK
4) The function fetches your Sheet as CSV and returns it to the page.
   - This bypasses browser CORS and login redirects.

If it fails
-----------
- Make sure the Sheet is shared as "Anyone with the link -> Viewer"
- Or publish the specific tab: File -> Share -> Publish to the web
- Confirm the correct tab GID (the number after #gid= in your URL)
- Try opening the CSV endpoints directly:
  /export?format=csv&gid=..., /pub?output=csv, /gviz/tq?tqx=out:csv

Updating Data
-------------
- Edit the Google Sheet only. Refresh the page to see changes.
- No need to redeploy the site for data updates.
