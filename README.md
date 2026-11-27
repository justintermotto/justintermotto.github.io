# justintermotto.com

Static site (HTML/CSS/JS, no build step) hosted on GitHub Pages.

## Adding a credit

1. In the [Grid creator with hover](https://docs.google.com/spreadsheets/d/1pIpSj5_rU0U-luBvTnGrLA5zzQ_UyaFoDvXyqyofMhw/edit) sheet, paste a Spotify album or track link in a new row.
2. In the sheet, run **Credits → Fill in Spotify data**.
3. In this repo, run:
   ```sh
   ./update
   ```
   It pulls the latest repo, reads the sheet, rewrites `credits.json` (newest first, duplicates removed), and commits and pushes if anything changed. The site updates a minute or two later.

`./update --no-push` does everything except commit/push. `./update path/to/sheet.xlsx` reads a downloaded copy of the sheet instead of the live one.

## Setting up ./update (once per computer)

The sheet stays private. `./update` reads it as a Google *service account*, a robot account the sheet is shared with.

1. Go to [console.cloud.google.com](https://console.cloud.google.com), create a project (any name), and enable the **Google Sheets API** for it.
2. Go to **IAM & Admin → Service accounts → Create service account**. Give it any name and no roles.
3. Open the new service account, go to **Keys → Add key → Create new key → JSON**, and download it.
4. Move the key to `~/.config/justintermotto/service-account.json`:
   ```sh
   mkdir -p ~/.config/justintermotto
   mv ~/Downloads/<downloaded-key>.json ~/.config/justintermotto/service-account.json
   chmod 600 ~/.config/justintermotto/service-account.json
   ```
5. In the sheet, click **Share** and add the service account's email address (`...@<project>.iam.gserviceaccount.com`, shown on its page) as a **Viewer**.

Git also needs to be able to push to this repo from that computer (e.g. `gh auth login`).

Keep the key file private and never put it in the repo. Anyone with it can read the sheet. If it leaks, delete the key on the service account's page and create a new one.

## Local preview

`main.js` loads `credits.json` with `fetch`, which doesn't work from `file://`. Serve the folder instead:

```sh
python3 -m http.server
```

Then open http://localhost:8000.
