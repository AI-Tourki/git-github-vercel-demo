# Git, GitHub & Vercel Live Demo

A minimal **Next.js App Router** web app created to demonstrate core **Git** and **GitHub** workflows live, plus how **Vercel** connects directly to GitHub for automatic **Production** and **Pull Request Preview** deployments.

### Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) for the live demo app, or [http://localhost:3000/slides](http://localhost:3000/slides) for the built-in 10-slide visual keynote presentation (also live at `<your-vercel-url>/slides`).

---

## What's Live in This Repo

| Item | Name / Link | What It Demonstrates |
| :--- | :--- | :--- |
| **`main` branch** | `main` | The production source of truth (auto-deploys to Vercel Production). |
| **Merged PR #1** | `feature/contributors-wall` → `main` | A completed feature branch, Pull Request, and merge commit in history. |
| **Open PR #2** | `feature/theme-toggle` → `main` | An active Pull Request ready for code review, Vercel Preview URL, and live merging. |
| **Unmerged Branch** | `demo/welcome-message` | A pushed branch with no PR yet — ready to open a Pull Request live. |

---

## Core Git & GitHub Cheat Sheet

| Concept | What It Does | Command |
| :--- | :--- | :--- |
| **`main` branch** | Switch to the primary production branch | `git switch main` |
| **Branch** | Create and switch to a new isolated branch | `git switch -c feature/my-feature` |
| **Commit** | Save a snapshot of your staged changes locally | `git add . && git commit -m "feat: describe change"` |
| **Push** | Upload local commits to GitHub | `git push -u origin feature/my-feature` |
| **Pull** | Download & merge latest commits from GitHub | `git pull origin main` |
| **Pull Request (PR)** | Propose merging your branch into `main` on GitHub | Open in GitHub UI or `gh pr create --base main` |
| **Merge** | Combine an approved branch into `main` | Click **Merge pull request** on GitHub |
| **Fork** | Copy another user's repo to your own GitHub account | Click **Fork** on GitHub (or `gh repo fork`) |

---

## How to Fork & Contribute (Try It Yourself!)

Want to practice **Fork → Branch → Commit → Push → Pull Request**?

1. Click **Fork** at the top-right of `Salmanisco/git-github-vercel-demo` to create your own copy.
2. Clone your fork:
   ```bash
   git clone https://github.com/<your-username>/git-github-vercel-demo.git
   cd git-github-vercel-demo
   ```
3. Create a new branch:
   ```bash
   git switch -c feat/add-my-name
   ```
4. Open `data/contributors.js` and add your name to `CONTRIBUTORS`.
5. Commit and push to your fork:
   ```bash
   git add data/contributors.js
   git commit -m "feat: add <your-name> to contributors"
   git push -u origin feat/add-my-name
   ```
6. Open a **Pull Request** on GitHub from your fork's branch back into `Salmanisco/git-github-vercel-demo` (`main`).

---

## How to Connect Vercel to This Repo

Because this project uses **Next.js**, Vercel auto-detects everything with **zero configuration**:

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with **GitHub**.
2. Click **Import** next to `Salmanisco/git-github-vercel-demo`.
3. Leave all settings at their defaults (**Framework Preset: Next.js**) and click **Deploy**.
4. **Production Deployment (`main`)**: Within ~10 seconds, your live Production URL is ready. Every future merge to `main` automatically redeploys Production.
5. **Preview Deployments (Pull Requests)**:
   - Open a Pull Request (or push a new commit to **PR #2 `feature/theme-toggle`**).
   - Vercel automatically builds a unique **Preview URL** and posts it directly inside the GitHub Pull Request!
   - Click the Preview URL to test the Dark Mode toggle live *before* merging.
   - Click **Merge pull request** on GitHub → Vercel automatically promotes the change to Production!

---

## Presenter Walkthrough

See [`DEMO_GUIDE.md`](./DEMO_GUIDE.md) for a step-by-step 10–15 minute live demo script.
