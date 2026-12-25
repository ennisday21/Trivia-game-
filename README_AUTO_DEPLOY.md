# Phone-First GitHub Auto-Unpack Workflow

This workflow lets you update **DJ's Trivia Party** (`ennisday21/Trivia-game-`, branch `main`) straight from your phone without manually replacing files one by one.

## One-Time Setup on GitHub (Phone or Desktop)
1. Open your repo on GitHub: `ennisday21/Trivia-game-`
2. Go to **Add file → Create new file**
3. Type the exact path: `.github/workflows/unpack-update.yml`
4. Paste the contents of `.github/workflows/unpack-update.yml` from this zip and tap **Commit changes** (directly to `main`).
5. Make sure GitHub Actions has write permission:
   - **Settings → Actions → General → Workflow permissions**
   - Select **Read and write permissions** → **Save**.

> **Note:** On a **one-time** bootstrap, GitHub won't run a workflow that didn't exist before the push. After `.github/workflows/unpack-update.yml` is committed to `main`, every future `trivia-update*.zip` or `*-update*.zip` you upload will unpack automatically.

## How Future Updates Work (From Your Phone)
1. Open `ennisday21/Trivia-game-` on GitHub.
2. Tap **Add file → Upload files**.
3. Drop your `trivia-update*.zip` (or any `*-update*.zip`) in the **repo root**.
4. Tap **Commit changes** on `main`.
5. GitHub Actions automatically:
   - Unzips the archive cleanly over the repo (ignoring `__MACOSX` and `.DS_Store`, blocking unsafe paths like `..`).
   - Validates every `.json` file inside the zip with Python `json.load` (stops before pushing if any JSON is broken).
   - Deletes the temporary `.zip` file so your repo stays clean.
   - Commits the extracted files back to `main`, triggering **Cloudflare Pages** to auto-deploy live.

> We intentionally do **not** put `[skip ci]` in the commit message so Cloudflare Pages auto-deploys right away. Because the zip is deleted in the commit, the workflow won't loop.

## Reusing This in Koaldify Edits (or Any Future Web App Repo)
1. Copy `.github/workflows/unpack-update.yml` into the new repo at the exact same path (`.github/workflows/unpack-update.yml`).
2. In the new repo, go to **Settings → Actions → General → Workflow permissions** and select **Read and write permissions → Save**.
3. If your default branch isn't `main`, replace `main` in the workflow file with your branch name.
4. Upload any `*-update*.zip` (for example, `koaldify-update-v1.1.zip` or `site-update.zip`) to the repo root to trigger automatic unpacking and deployment.
