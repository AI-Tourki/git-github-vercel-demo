const GIT_CONCEPTS = [
  {
    title: "main Branch",
    tag: "Source of Truth",
    description:
      "The primary production branch of your repository. Every commit merged into main automatically deploys to Vercel Production.",
    analogy: "Think of main as the published edition of a book.",
    command: "git switch main",
  },
  {
    title: "Branches",
    tag: "Git",
    description:
      "Lightweight, isolated workspaces where you build features or fixes without breaking main.",
    analogy: "Like making a draft copy of a document to experiment safely.",
    command: "git switch -c feature/my-idea",
  },
  {
    title: "Push",
    tag: "Git → GitHub",
    description:
      "Uploads your local commits from your computer up to the remote repository on GitHub.",
    analogy: "Uploading your saved local draft to the cloud.",
    command: "git push -u origin feature/my-idea",
  },
  {
    title: "Pull",
    tag: "GitHub → Git",
    description:
      "Downloads and merges the latest commits from GitHub down to your local machine.",
    analogy: "Refreshing your local folder with teammates' latest changes.",
    command: "git pull origin main",
  },
  {
    title: "Pull Request (PR)",
    tag: "GitHub + Vercel",
    description:
      "A proposal to merge your branch into main. Enables code review, discussion, and an automatic Vercel Preview URL.",
    analogy: "Submitting your draft for review before publishing.",
    command: "gh pr create --base main",
  },
  {
    title: "Merge",
    tag: "Git / GitHub",
    description:
      "Combines an approved feature branch's commits into main, making the changes live for everyone.",
    analogy: "Publishing the approved draft into the final edition.",
    command: "git merge feature/my-idea",
  },
  {
    title: "Fork",
    tag: "GitHub",
    description:
      "Creates your own independent copy of someone else's repository under your GitHub account so you can contribute via PR.",
    analogy: "Photocopying a recipe book so you can write your own edits.",
    command: "gh repo fork Salmanisco/git-github-vercel-demo --clone",
  },
];

function renderConcepts() {
  const grid = document.getElementById("concepts-grid");
  if (!grid) return;

  grid.innerHTML = GIT_CONCEPTS.map(
    (item) => `
      <article class="concept-card">
        <div class="concept-top">
          <h3>${item.title}</h3>
          <span class="concept-tag">${item.tag}</span>
        </div>
        <p class="concept-desc">${item.description}</p>
        <p class="concept-analogy">${item.analogy}</p>
        <div class="cmd-box">
          <code>${item.command}</code>
          <button class="copy-btn" type="button" data-cmd="${item.command}">Copy</button>
        </div>
      </article>
    `
  ).join("");

  grid.addEventListener("click", async (event) => {
    const btn = event.target.closest(".copy-btn");
    if (!btn) return;
    const cmd = btn.getAttribute("data-cmd");
    try {
      await navigator.clipboard.writeText(cmd);
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = "Copy";
      }, 1400);
    } catch {
      btn.textContent = "Copy failed";
      setTimeout(() => {
        btn.textContent = "Copy";
      }, 1400);
    }
  });
}

function renderContributors() {
  const list = document.getElementById("contributors-list");
  if (!list || !Array.isArray(window.CONTRIBUTORS)) return;

  list.innerHTML = window.CONTRIBUTORS.map(
    (person) => `
      <article class="contributor-card">
        <div class="contributor-header">
          <span class="contributor-name">${person.name}</span>
          <span class="contributor-role">${person.role}</span>
        </div>
        <p class="contributor-note">${person.note}</p>
      </article>
    `
  ).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderConcepts();
  renderContributors();
});
