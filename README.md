# justintermotto.com

Static site (HTML/CSS/JS, no build step) hosted on GitHub Pages.

## Adding a credit

1. In the [Grid creator with hover](https://docs.google.com/spreadsheets/d/1pIpSj5_rU0U-luBvTnGrLA5zzQ_UyaFoDvXyqyofMhw/edit) sheet, paste the Spotify album link in a new row and let the sheet's script fill in the image, title, artist and release date.
2. In this repo, run:
   ```sh
   ./update
   ```
   This reads the sheet and rewrites `credits.json` (newest first, duplicates removed). It prints what was added or removed.
3. Commit and push `credits.json`.

The sheet must be shared as "Anyone with the link: Viewer" so the script can read it without logging in. If it isn't, download it (File → Download → .xlsx) and run `./update "path/to/Grid creator with hover.xlsx"` instead.

## Local preview

`main.js` loads `credits.json` with `fetch`, which doesn't work from `file://`. Serve the folder instead:

```sh
python3 -m http.server
```

Then open http://localhost:8000.
