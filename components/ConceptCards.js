"use client";

import { useState } from "react";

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

export default function ConceptCards() {
  const [copiedCmd, setCopiedCmd] = useState(null);

  async function handleCopy(cmd) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd(null), 1400);
    } catch {
      setCopiedCmd(null);
    }
  }

  return (
    <div className="concepts-grid">
      {GIT_CONCEPTS.map((item) => (
        <article key={item.title} className="concept-card">
          <div className="concept-top">
            <h3>{item.title}</h3>
            <span className="concept-tag">{item.tag}</span>
          </div>
          <p className="concept-desc">{item.description}</p>
          <p className="concept-analogy">{item.analogy}</p>
          <div className="cmd-box">
            <code>{item.command}</code>
            <button
              className="copy-btn"
              type="button"
              onClick={() => handleCopy(item.command)}
            >
              {copiedCmd === item.command ? "Copied!" : "Copy"}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
