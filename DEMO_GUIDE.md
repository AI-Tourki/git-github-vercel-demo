# Live Presenter Guide (10–15 Minutes)

Follow this script step-by-step to demonstrate **Git**, **GitHub**, and **Vercel** live using `Salmanisco/git-github-vercel-demo`.

> **Tip:** Start by opening `/slides` (`http://localhost:3000/slides` or `<your-vercel-url>/slides`) to walk students through the 10-slide visual lingo keynote before switching to `/`!

---

## Part 1: Tour GitHub (`main`, Commits, Branches, PRs) — 3 min

1. Open `https://github.com/Salmanisco/git-github-vercel-demo`.
2. Point out the **`main`** branch dropdown:
   - Show the 3 live branches: `main`, `feature/theme-toggle`, and `demo/welcome-message`.
3. Click **Commits** on `main`:
   - Show the initial commit and the **Merge pull request #1** commit.
4. Click **Pull requests**:
   - Click **Closed** → open **PR #1 (`feat: add live contributors wall`)** to show a completed, merged PR and its diff (`Files changed`).
   - Click **Open** → open **PR #2 (`feat: add dark/light theme toggle`)** to show an active PR waiting for review.

---

## Part 2: Live Branch, Commit, Push & Open PR — 3 min

Show how local Git connects to GitHub using the existing `demo/welcome-message` branch:

```bash
git branch -a
git switch demo/welcome-message
```

1. Open `data/contributors.js` and edit the `note` field (or add a new entry).
2. Commit and push from your terminal:
   ```bash
   git status
   git add data/contributors.js
   git commit -m "demo: live edit during workshop"
   git push
   ```
3. Refresh GitHub — show the yellow **"Compare & pull request"** banner for `demo/welcome-message` and click it to open a Pull Request live.

---

## Part 3: Live Merge & `git pull` — 2 min

1. Merge the PR you just opened (or PR #2 after connecting Vercel in Part 5) on GitHub.
2. Back in your terminal, show that local `main` doesn't have the merge yet, then run `git pull`:
   ```bash
   git switch main
   git pull origin main
   git log --graph --oneline -n 5
   ```
3. Point out how `git pull` brought the GitHub merge commit down to your laptop.

---

## Part 4: Live Fork Walkthrough — 2 min

> **Note:** GitHub does not let you fork your own personal repo into the same personal account. That's why this repo is **Public** — any attendee or second GitHub account can fork it!

1. Explain the **Fork** button at the top-right of the repo:
   - Clicking **Fork** creates `<attendee>/git-github-vercel-demo` under their account.
   - They edit `data/contributors.js`, push to their fork, and open a **cross-repo Pull Request** back to `Salmanisco/git-github-vercel-demo`.
2. Invite an attendee (or use a second account) to fork and open a live PR!

---

## Part 5: Connect Vercel to GitHub (Production + PR Previews) — 4 min

1. Open [vercel.com/new](https://vercel.com/new) → click **Import** on `Salmanisco/git-github-vercel-demo` → Vercel auto-detects **Next.js** → click **Deploy** (zero config!).
2. Open the live **Production URL** — this is what's currently on `main` (light mode, Contributors Wall).
3. Now demonstrate **Preview Deployments**:
   - Switch to `feature/theme-toggle` locally and push a tiny commit (e.g. a comment or tweak) so Vercel triggers a Preview build for **PR #2**:
     ```bash
     git switch feature/theme-toggle
     git commit --allow-empty -m "chore: trigger vercel preview"
     git push
     ```
   - Open **PR #2** on GitHub → watch the **Vercel bot** post a live **Preview URL** right inside the PR!
   - Open the Preview URL side-by-side with Production:
     - **Production (`main`)**: Standard light mode.
     - **PR #2 Preview**: Shows the `"Preview Feature (PR #2): Dark Mode Toggle"` banner and working **Dark Mode** button!
4. Click **Merge pull request** on PR #2 → watch Vercel automatically redeploy **Production (`main`)** with Dark Mode live in ~10 seconds!
