"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./slides.css";

const SLIDE_TITLES = [
  "01 · Ship AI Apps Like a Pro",
  "02 · Ask AI & Time-Travel Undo",
  "03 · Three Tools, One Pipeline",
  "04 · Repo & Commit Time Machine",
  "05 · Never Break main (Branches)",
  "06 · Push Up, Pull Down",
  "07 · Pull Request & Merge",
  "08 · Branch vs. Fork",
  "09 · GitHub → Vercel Playground",
  "10 · Live Demo 1: Vercel & PR #2",
  "11 · Class Activity: Add Your Name",
  "12 · Live Demo 2: Reject 1 & Bulk Merge",
  "13 · Workshop Wrap-Up",
];

const COVER_TOOLS = {
  git: {
    label: "Git",
    color: "var(--g-blue)",
    desc: "Your local time machine — save checkpoints and create safe branches before every AI prompt.",
  },
  github: {
    label: "GitHub",
    color: "var(--g-purple)",
    desc: "Your cloud code hub — store repos online, review Pull Requests, and fork starter templates.",
  },
  vercel: {
    label: "Vercel",
    color: "var(--g-green)",
    desc: "Your auto-publisher — turns your GitHub repo into live Production & PR Preview URLs in seconds.",
  },
};

const COMMIT_HISTORY = [
  { id: "C1", hash: "4eedc21", msg: "feat: initial Next.js app", detail: "Created app/page.js and base layout." },
  { id: "C2", hash: "7a3f1c8", msg: "feat: add hero & workflow", detail: "Added the 6-step visual Git pipeline." },
  { id: "C3", hash: "23aff3f", msg: "feat: add contributors wall", detail: "Added data/contributors.js via PR #1." },
  { id: "C4", hash: "9c4e2a1", msg: "fix: polish mobile spacing", detail: "Adjusted card grid for smaller screens." },
  { id: "C5", hash: "d18b4f0", msg: "feat: connect AI chat API", detail: "Wired /api/chat route to stream responses." },
];

const CONFETTI_BITS = [
  { tx: "-52px", ty: "-44px", bg: "#4285f4" },
  { tx: "54px", ty: "-48px", bg: "#ea4335" },
  { tx: "-38px", ty: "-64px", bg: "#fbbc04" },
  { tx: "36px", ty: "-62px", bg: "#34a853" },
  { tx: "-64px", ty: "-14px", bg: "#8430ce" },
  { tx: "66px", ty: "-18px", bg: "#4285f4" },
];

function ConfettiBurst({ show }) {
  if (!show) return null;
  return (
    <>
      {CONFETTI_BITS.map((b, i) => (
        <span
          key={i}
          className="k-confetti-piece"
          style={{ "--tx": b.tx, "--ty": b.ty, background: b.bg }}
        />
      ))}
    </>
  );
}

export default function SlidesPage() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState("next");
  const [overviewOpen, setOverviewOpen] = useState(false);

  // Slide 1: Cover pill explorer
  const [coverTool, setCoverTool] = useState("git");

  // Slide 2: AI Crash & Rollback
  const [aiStatus, setAiStatus] = useState("clean"); // clean | broken | restored

  // Slide 3: Pipeline Runner
  const [pipeStage, setPipeStage] = useState(0); // 0 | 1 | 2 | 3

  // Slide 4: Commits & Time-Travel Inspector
  const [commitCount, setCommitCount] = useState(3);
  const [selectedCommit, setSelectedCommit] = useState(2);

  // Slide 5: Interactive Branch Builder
  const [hasBranch, setHasBranch] = useState(false);
  const [branchCommits, setBranchCommits] = useState(0);

  // Slide 6: Interactive Push & Pull Simulator
  const [localCommits, setLocalCommits] = useState(["C1", "C2"]);
  const [remoteCommits, setRemoteCommits] = useState(["C1", "C2"]);
  const [syncAnim, setSyncAnim] = useState(null); // "push" | "pull" | null
  const [syncCmd, setSyncCmd] = useState("git status  # Both Laptop and GitHub are synced");

  // Slide 7: Interactive PR & Merge
  const [prStage, setPrStage] = useState(0); // 0=ready, 1=opened, 2=approved, 3=merged

  // Slide 8: Interactive Branch vs Fork
  const [demoBranches, setDemoBranches] = useState(1);
  const [forked, setForked] = useState(false);
  const [forkCount, setForkCount] = useState(0);
  const [crossPr, setCrossPr] = useState(false);

  // Slide 9: Interactive Vercel Dual-Browser Playground
  const [previewDark, setPreviewDark] = useState(false);
  const [prodDark, setProdDark] = useState(false);
  const [vercelState, setVercelState] = useState("idle"); // idle | deploying | merged

  // Slides 10-13: Interactive Checklists & Copy Feedback
  const [checkedAgenda, setCheckedAgenda] = useState({});
  const [copiedKey, setCopiedKey] = useState(null);

  const total = SLIDE_TITLES.length;

  function goTo(idx) {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setDir(clamped >= current ? "next" : "prev");
    setCurrent(clamped);
  }

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setOverviewOpen(false);
        return;
      }
      if (e.key.toLowerCase() === "g") {
        setOverviewOpen((prev) => !prev);
        return;
      }
      if (overviewOpen) return;
      if (e.key === "ArrowRight") {
        setDir("next");
        setCurrent((c) => Math.min(total - 1, c + 1));
      } else if (e.key === "ArrowLeft") {
        setDir("prev");
        setCurrent((c) => Math.max(0, c - 1));
      } else if (
        e.key === " " &&
        document.activeElement?.tagName !== "BUTTON" &&
        document.activeElement?.tagName !== "A"
      ) {
        e.preventDefault();
        setDir("next");
        setCurrent((c) => Math.min(total - 1, c + 1));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [overviewOpen, total]);

  // Slide 3: Run Full Pipeline
  function runPipeline() {
    setPipeStage(1);
    setTimeout(() => setPipeStage(2), 650);
    setTimeout(() => setPipeStage(3), 1300);
  }

  // Slide 6: Push & Pull handlers
  function handleLocalCommit() {
    const nextNum = Math.max(localCommits.length, remoteCommits.length) + 1;
    const tag = `C${nextNum}`;
    setLocalCommits((prev) => [...prev, tag]);
    setSyncCmd(`git commit -m "feat: add ${tag}"  # Local is ahead of GitHub`);
  }

  function handlePush() {
    setSyncAnim("push");
    setSyncCmd("git push origin main  # Uploading commits to GitHub...");
    setTimeout(() => {
      setRemoteCommits([...localCommits]);
      setSyncCmd("git push origin main  ✓ GitHub is now up to date!");
      setSyncAnim(null);
    }, 700);
  }

  function handleRemoteMerge() {
    const nextNum = Math.max(localCommits.length, remoteCommits.length) + 1;
    const tag = `C${nextNum}`;
    setRemoteCommits((prev) => [...prev, tag]);
    setSyncCmd(`# Teammate merged ${tag} on GitHub — your laptop is behind!`);
  }

  function handlePull() {
    setSyncAnim("pull");
    setSyncCmd("git pull origin main  # Downloading latest commits...");
    setTimeout(() => {
      setLocalCommits([...remoteCommits]);
      setSyncCmd("git pull origin main  ✓ Laptop is synced with GitHub!");
      setSyncAnim(null);
    }, 700);
  }

  // Slide 9: Vercel Merge
  function handleVercelMerge() {
    if (vercelState !== "idle") return;
    setVercelState("deploying");
    setTimeout(() => {
      setVercelState("merged");
      setProdDark(true);
    }, 1150);
  }

  async function copyText(key, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(null);
    }
  }

  const localAhead = localCommits.length > remoteCommits.length;
  const localBehind = remoteCommits.length > localCommits.length;

  return (
    <div className="keynote-root">
      {/* Drifting Google 4-Color Ambient Orbs */}
      <div className="k-ambient" aria-hidden="true">
        <div className="k-orb k-orb-1" />
        <div className="k-orb k-orb-2" />
        <div className="k-orb k-orb-3" />
        <div className="k-orb k-orb-4" />
      </div>

      {/* Google 4-Color Top Progress Bar */}
      <div className="k-progress-track">
        <div
          className="k-progress-fill"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </div>

      {/* Main Slide Stage */}
      <main className="k-stage">
        <div key={current} className={`k-slide ${dir === "next" ? "k-slide-next" : "k-slide-prev"}`}>

          {/* =========================================================
              SLIDE 1: COVER
              ========================================================= */}
          {current === 0 && (
            <>
              <div className="k-anim k-d1 k-eyebrow">
                <span className="k-dot k-pulse" style={{ background: "var(--g-blue)" }} />
                AI App Development · Interactive Keynote
              </div>

              <h1 className="k-anim k-d2 k-h1">
                Ship AI Apps <span className="k-blue">Like a Pro.</span>
              </h1>

              <p className="k-anim k-d3 k-lead">
                Click any tool below to preview its superpower — then press <strong>Start Keynote</strong>.
              </p>

              {/* Interactive Trio Explorer */}
              <div className="k-anim k-d3 k-btn-row">
                {Object.entries(COVER_TOOLS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCoverTool(key)}
                    className={`k-btn ${coverTool === key ? "k-btn-blue" : "k-btn-ghost"}`}
                    style={
                      coverTool === key
                        ? { background: item.color, color: "#ffffff" }
                        : undefined
                    }
                  >
                    <span
                      className="k-dot"
                      style={{ background: coverTool === key ? "#ffffff" : item.color }}
                    />
                    {item.label}
                  </button>
                ))}
              </div>

              <div
                key={coverTool}
                className="k-pop k-card"
                style={{ maxWidth: 600, padding: "1.1rem 1.5rem", fontSize: "0.95rem", color: "var(--k-muted)" }}
              >
                <strong style={{ color: COVER_TOOLS[coverTool].color }}>
                  {COVER_TOOLS[coverTool].label}:
                </strong>{" "}
                {COVER_TOOLS[coverTool].desc}
              </div>

              <div className="k-anim k-d4 k-btn-row">
                <button type="button" className="k-btn k-btn-blue" onClick={() => goTo(1)}>
                  Start Keynote &rarr;
                </button>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 2: INTERACTIVE AI CRASH & GIT ROLLBACK
              ========================================================= */}
          {current === 1 && (
            <>
              <span className="k-anim k-d1 k-eyebrow">Why Git Exists · Try It Live</span>
              <h2 className="k-anim k-d2 k-h2">
                AI writes code fast. Sometimes <span className="k-red">too</span> fast.
              </h2>

              <div className="k-anim k-d2 k-btn-row">
                <button
                  type="button"
                  className="k-btn k-btn-red"
                  disabled={aiStatus === "broken"}
                  onClick={() => setAiStatus("broken")}
                >
                  Ask AI to Redesign Header
                </button>
                <button
                  type="button"
                  className="k-btn k-btn-green"
                  disabled={aiStatus !== "broken"}
                  onClick={() => setAiStatus("restored")}
                >
                  ↺ Roll Back to C3 (Git)
                </button>
                <button
                  type="button"
                  className="k-btn k-btn-ghost"
                  onClick={() => setAiStatus("clean")}
                >
                  Reset
                </button>
              </div>

              <div className="k-anim k-d3 k-grid-2">
                {/* Without Git */}
                <div className={`k-card ${aiStatus === "broken" ? "k-tonal-red k-shake k-card-active-red" : ""}`} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong className="k-red" style={{ fontSize: "0.82rem", textTransform: "uppercase" }}>Without Git</strong>
                    <span className="k-pill">{aiStatus === "broken" ? "Broken · No Undo" : "Single Folder"}</span>
                  </div>
                  <div style={{ fontFamily: "monospace", fontSize: "0.82rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <div style={{ padding: "0.55rem 0.8rem", borderRadius: 12, background: "var(--k-content)" }}>app_v1/</div>
                    <div style={{ padding: "0.55rem 0.8rem", borderRadius: 12, background: "var(--k-content)" }}>app_final_v2/</div>
                    {aiStatus === "broken" && (
                      <div className="k-pop" style={{ padding: "0.55rem 0.8rem", borderRadius: 12, background: "var(--g-red-soft)", color: "var(--g-red)", fontWeight: 700 }}>
                        SyntaxError: Header broken! (Overwrote v2)
                      </div>
                    )}
                  </div>
                </div>

                {/* With Git */}
                <div className={`k-card ${aiStatus === "restored" ? "k-tonal-green k-card-active-green" : ""}`} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong className="k-green" style={{ fontSize: "0.82rem", textTransform: "uppercase" }}>With Git</strong>
                    <span className="k-pill k-green">
                      {aiStatus === "clean" && "Working ✓"}
                      {aiStatus === "broken" && "C4 Broke — Click Roll Back!"}
                      {aiStatus === "restored" && "Restored to C3 ✓"}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.9rem 0" }}>
                    {["C1", "C2", "C3"].map((c, i) => (
                      <div key={c} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "none", gap: "0.5rem" }}>
                        <div style={{ width: 38, height: 38, borderRadius: "999px", background: "var(--g-green)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.78rem" }}>
                          {c}
                        </div>
                        {i < 2 && <div style={{ flex: 1, height: 4, borderRadius: 999, background: "var(--g-green)" }} />}
                      </div>
                    ))}
                    {aiStatus === "broken" && (
                      <div className="k-pop" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <div style={{ width: 24, height: 4, borderRadius: 999, background: "var(--g-red)" }} />
                        <div style={{ width: 38, height: 38, borderRadius: "999px", background: "var(--g-red)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.78rem" }}>
                          C4!
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="k-anim k-d4 k-terminal">
                <div>
                  <span className="k-terminal-prompt">$</span>
                  {aiStatus === "clean" && "git status  # Working tree clean at C3"}
                  {aiStatus === "broken" && "git diff    # AI broke Header.js — run git restore!"}
                  {aiStatus === "restored" && "git checkout C3 -- .  # Back to working app in 0.1s!"}
                </div>
                <span className="k-terminal-status">{aiStatus.toUpperCase()}</span>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 3: INTERACTIVE 3-TOOL PIPELINE
              ========================================================= */}
          {current === 2 && (
            <>
              <span className="k-anim k-d1 k-eyebrow">The Big Picture · Interactive Flow</span>
              <h2 className="k-anim k-d2 k-h2">Three Tools. One Pipeline.</h2>

              <div className="k-anim k-d2 k-btn-row">
                <button type="button" className="k-btn k-btn-blue" onClick={runPipeline}>
                  ▶ Run Full Pipeline
                </button>
                <button type="button" className="k-btn k-btn-ghost" onClick={() => setPipeStage(0)}>
                  Reset
                </button>
              </div>

              <div className="k-anim k-d3 k-grid-3">
                <div
                  onClick={() => setPipeStage(1)}
                  className={`k-card k-card-interactive ${pipeStage >= 1 ? "k-card-active-blue" : ""}`}
                  style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="k-blue" style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>1 · Laptop</span>
                    {pipeStage >= 1 && <span className="k-pop k-pill k-blue">Saved ✓</span>}
                  </div>
                  <h3 style={{ fontSize: "1.45rem", fontWeight: 800 }}>Git</h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--k-muted)" }}>
                    Tracks checkpoints and creates safe branches locally.
                  </p>
                </div>

                <div
                  onClick={() => setPipeStage(2)}
                  className={`k-card k-card-interactive ${pipeStage >= 2 ? "k-card-active-purple" : ""}`}
                  style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="k-purple" style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>2 · Cloud</span>
                    {pipeStage >= 2 && <span className="k-pop k-pill k-purple">Pushed ✓</span>}
                  </div>
                  <h3 style={{ fontSize: "1.45rem", fontWeight: 800 }}>GitHub</h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--k-muted)" }}>
                    Stores your repo online for Pull Requests, merges &amp; forks.
                  </p>
                </div>

                <div
                  onClick={() => setPipeStage(3)}
                  className={`k-card k-card-interactive ${pipeStage >= 3 ? "k-card-active-green" : ""}`}
                  style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="k-green" style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>3 · Live Web</span>
                    {pipeStage >= 3 && <span className="k-pop k-pill k-green">Live URL ✓</span>}
                  </div>
                  <h3 style={{ fontSize: "1.45rem", fontWeight: 800 }}>Vercel</h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--k-muted)" }}>
                    Auto-builds every push and gives you a public URL.
                  </p>
                </div>
              </div>

              <div className="k-anim k-d4 k-terminal">
                <div>
                  <span className="k-terminal-prompt">$</span>
                  {pipeStage === 0 && "Click 'Run Full Pipeline' to watch code travel from Laptop → Web"}
                  {pipeStage === 1 && 'git commit -m "feat: new AI feature"  # 1/3 Saved on laptop'}
                  {pipeStage === 2 && "git push origin main                  # 2/3 Uploaded to GitHub"}
                  {pipeStage === 3 && "▲ Vercel deployed https://git-github-vercel-demo.vercel.app  # 3/3 LIVE!"}
                </div>
                <span className="k-terminal-status">{pipeStage} / 3</span>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 4: INTERACTIVE COMMIT & TIME-TRAVEL INSPECTOR
              ========================================================= */}
          {current === 3 && (
            <>
              <span className="k-anim k-d1 k-eyebrow">Lingo · Repo &amp; Commits</span>
              <h2 className="k-anim k-d2 k-h2">Your Project&apos;s Time Machine</h2>

              <div className="k-anim k-d3 k-card" style={{ width: "100%", maxWidth: 860, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontFamily: "monospace", fontSize: "0.84rem", color: "var(--k-muted)" }}>
                    Click any commit node to inspect it:
                  </span>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      type="button"
                      className="k-btn k-btn-blue"
                      disabled={commitCount >= 5}
                      onClick={() => {
                        const next = Math.min(5, commitCount + 1);
                        setCommitCount(next);
                        setSelectedCommit(next - 1);
                      }}
                    >
                      {commitCount >= 5 ? "All 5 Commits Saved ✓" : "+ Make a Commit"}
                    </button>
                    <button
                      type="button"
                      className="k-btn k-btn-ghost"
                      onClick={() => {
                        setCommitCount(3);
                        setSelectedCommit(2);
                      }}
                    >
                      Reset
                    </button>
                  </div>
                </div>

                {/* Clickable Timeline */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", overflowX: "auto", padding: "0.75rem 0.25rem" }}>
                  {COMMIT_HISTORY.slice(0, commitCount).map((c, i) => {
                    const isSel = i === selectedCommit;
                    return (
                      <div key={c.id} style={{ display: "flex", alignItems: "center", flex: i < commitCount - 1 ? 1 : "none", gap: "0.45rem" }}>
                        <button
                          type="button"
                          onClick={() => setSelectedCommit(i)}
                          className="k-pop"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "0.35rem",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            flexShrink: 0,
                          }}
                        >
                          <div
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: "999px",
                              background: isSel ? "var(--g-blue)" : "var(--k-content)",
                              color: isSel ? "#ffffff" : "var(--k-ink)",
                              border: `2px solid ${isSel ? "var(--g-blue)" : "var(--k-border)"}`,
                              boxShadow: isSel ? "0 0 0 4px var(--g-blue-soft)" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: 800,
                              fontSize: "0.85rem",
                              transition: "all 0.2s ease",
                            }}
                          >
                            {c.id}
                          </div>
                          <span style={{ fontSize: "0.72rem", fontFamily: "monospace", color: isSel ? "var(--g-blue)" : "var(--k-muted)" }}>
                            {c.hash}
                          </span>
                        </button>
                        {i < commitCount - 1 && <div style={{ flex: 1, minWidth: 20, height: 4, borderRadius: 999, background: "var(--g-blue)" }} />}
                      </div>
                    );
                  })}
                </div>

                {/* Snapshot Inspector */}
                <div key={selectedCommit} className="k-pop" style={{ padding: "0.95rem 1.2rem", borderRadius: 16, background: "var(--k-content)", border: "1px solid var(--k-border)", textAlign: "left", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.5rem" }}>
                  <div>
                    <strong className="k-blue" style={{ fontFamily: "monospace", fontSize: "0.85rem" }}>
                      {COMMIT_HISTORY[selectedCommit].id} ({COMMIT_HISTORY[selectedCommit].hash})
                    </strong>
                    <div style={{ fontWeight: 700, marginTop: "0.15rem" }}>{COMMIT_HISTORY[selectedCommit].msg}</div>
                    <div style={{ fontSize: "0.84rem", color: "var(--k-muted)" }}>{COMMIT_HISTORY[selectedCommit].detail}</div>
                  </div>
                  <span className="k-pill k-blue" style={{ alignSelf: "center" }}>
                    {selectedCommit === commitCount - 1 ? "HEAD (Latest)" : "Past Checkpoint"}
                  </span>
                </div>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 5: INTERACTIVE BRANCH BUILDER
              ========================================================= */}
          {current === 4 && (
            <>
              <span className="k-anim k-d1 k-eyebrow">Lingo · main &amp; Branches</span>
              <h2 className="k-anim k-d2 k-h2">
                Never break <code>main</code>.
              </h2>

              <div className="k-anim k-d2 k-btn-row">
                <button
                  type="button"
                  className="k-btn k-btn-purple"
                  disabled={hasBranch}
                  onClick={() => setHasBranch(true)}
                >
                  Create Branch (feature/dark-mode)
                </button>
                <button
                  type="button"
                  className="k-btn k-btn-blue"
                  disabled={!hasBranch || branchCommits >= 3}
                  onClick={() => setBranchCommits((n) => Math.min(3, n + 1))}
                >
                  + Commit on Branch ({branchCommits}/3)
                </button>
                <button
                  type="button"
                  className="k-btn k-btn-ghost"
                  onClick={() => {
                    setHasBranch(false);
                    setBranchCommits(0);
                  }}
                >
                  Reset
                </button>
              </div>

              <div className="k-anim k-d3 k-card" style={{ width: "100%", maxWidth: 860, overflowX: "auto" }}>
                <svg viewBox="0 0 760 215" style={{ width: "100%", minWidth: 580, height: "auto" }} role="img" aria-label="Interactive main vs feature branch diagram">
                  <line x1="60" y1="68" x2="540" y2="68" stroke="var(--g-blue)" strokeWidth="5" strokeLinecap="round" className="k-draw" />
                  <circle cx="95" cy="68" r="14" fill="var(--g-blue)" />
                  <text x="95" y="72" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">C1</text>
                  <circle cx="220" cy="68" r="14" fill="var(--g-blue)" />
                  <text x="220" y="72" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">C2</text>
                  <text x="95" y="40" fill="var(--g-blue)" fontSize="13" fontWeight="700">main (Untouched &amp; Live)</text>

                  <rect x="556" y="42" width="180" height="52" rx="14" fill="var(--k-content)" stroke="var(--g-green)" strokeWidth="2.5" />
                  <circle cx="580" cy="68" r="6" fill="var(--g-green)" className="k-pulse" />
                  <text x="598" y="64" fill="var(--g-green)" fontSize="13" fontWeight="700">Vercel Production</text>
                  <text x="598" y="82" fill="var(--k-muted)" fontSize="12">100% safe for users</text>

                  {hasBranch && (
                    <g>
                      <path d="M 234 68 C 280 68, 290 156, 350 156 L 560 156" fill="none" stroke="var(--g-purple)" strokeWidth="4.5" strokeLinecap="round" className="k-draw" />
                      <text x="350" y="192" fill="var(--g-purple)" fontSize="13" fontWeight="700">feature/dark-mode (Your Safe Sandbox)</text>
                    </g>
                  )}
                  {hasBranch && branchCommits >= 1 && (
                    <g className="k-pop">
                      <circle cx="380" cy="156" r="14" fill="var(--g-purple)" />
                      <text x="380" y="160" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">F1</text>
                    </g>
                  )}
                  {hasBranch && branchCommits >= 2 && (
                    <g className="k-pop">
                      <circle cx="460" cy="156" r="14" fill="var(--g-purple)" />
                      <text x="460" y="160" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">F2</text>
                    </g>
                  )}
                  {hasBranch && branchCommits >= 3 && (
                    <g className="k-pop">
                      <circle cx="540" cy="156" r="14" fill="var(--g-purple)" />
                      <text x="540" y="160" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">F3</text>
                    </g>
                  )}
                </svg>
              </div>

              <div className="k-anim k-d4 k-terminal">
                <div>
                  <span className="k-terminal-prompt">$</span>
                  {!hasBranch && "git branch  # Currently on * main"}
                  {hasBranch && branchCommits === 0 && "git switch -c feature/dark-mode  # Branched safely off main!"}
                  {hasBranch && branchCommits > 0 && `git commit -m "feat: dark mode step ${branchCommits}"  # main is still untouched!`}
                </div>
                <span className="k-terminal-status">{hasBranch ? "feature/dark-mode" : "main"}</span>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 6: INTERACTIVE PUSH & PULL SIMULATOR
              ========================================================= */}
          {current === 5 && (
            <>
              <span className="k-anim k-d1 k-eyebrow">Lingo · Push &amp; Pull</span>
              <h2 className="k-anim k-d2 k-h2">Push up. Pull down.</h2>

              <div className="k-anim k-d2 k-btn-row">
                <button type="button" className="k-btn k-btn-ghost" onClick={handleLocalCommit} disabled={syncAnim !== null}>
                  + Commit Locally
                </button>
                <button type="button" className="k-btn k-btn-blue" onClick={handlePush} disabled={!localAhead || syncAnim !== null}>
                  ⬆ Push (git push)
                </button>
                <button type="button" className="k-btn k-btn-ghost" onClick={handleRemoteMerge} disabled={syncAnim !== null}>
                  + Teammate Merges on GitHub
                </button>
                <button type="button" className="k-btn k-btn-green" onClick={handlePull} disabled={!localBehind || syncAnim !== null}>
                  ⬇ Pull (git pull)
                </button>
              </div>

              <div className="k-anim k-d3" style={{ width: "100%", maxWidth: 780, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {/* GitHub Cloud Box */}
                <div className={`k-card ${syncAnim === "push" ? "k-card-active-blue" : ""}`} style={{ padding: "1.15rem 1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ textAlign: "left" }}>
                    <strong className="k-purple">GitHub (Cloud)</strong>
                    <div style={{ fontSize: "0.78rem", color: "var(--k-muted)" }}>origin/main</div>
                  </div>
                  <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                    {remoteCommits.map((c) => (
                      <span key={c} className="k-pop k-pill k-tonal-purple k-purple">{c}</span>
                    ))}
                  </div>
                </div>

                {/* Animated Packet Lane */}
                <div style={{ height: 48, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <div style={{ width: 3, height: "100%", background: "var(--k-border)", borderRadius: 999 }} />
                  {syncAnim === "push" && (
                    <span className="k-packet-up k-pill k-btn-blue" style={{ position: "absolute" }}>
                      ⬆ Pushing commits...
                    </span>
                  )}
                  {syncAnim === "pull" && (
                    <span className="k-packet-down k-pill k-btn-green" style={{ position: "absolute" }}>
                      ⬇ Pulling commits...
                    </span>
                  )}
                  {!syncAnim && (
                    <span className="k-pill" style={{ position: "absolute", fontSize: "0.74rem" }}>
                      {localAhead ? "Local ahead — click Push ⬆" : localBehind ? "Laptop behind — click Pull ⬇" : "In Sync ✓"}
                    </span>
                  )}
                </div>

                {/* Your Laptop Box */}
                <div className={`k-card ${syncAnim === "pull" ? "k-card-active-green" : ""}`} style={{ padding: "1.15rem 1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ textAlign: "left" }}>
                    <strong className="k-blue">Your Laptop (Local Git)</strong>
                    <div style={{ fontSize: "0.78rem", color: "var(--k-muted)" }}>main</div>
                  </div>
                  <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                    {localCommits.map((c) => (
                      <span key={c} className="k-pop k-pill k-tonal-blue k-blue">{c}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="k-anim k-d4 k-terminal">
                <div>
                  <span className="k-terminal-prompt">$</span>
                  {syncCmd}
                </div>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 7: INTERACTIVE PULL REQUEST & MERGE
              ========================================================= */}
          {current === 6 && (
            <>
              <span className="k-anim k-d1 k-eyebrow">Lingo · Pull Request &amp; Merge</span>
              <h2 className="k-anim k-d2 k-h2">Review before you ship.</h2>

              <div className="k-anim k-d2 k-btn-row">
                <button type="button" className="k-btn k-btn-blue" disabled={prStage >= 1} onClick={() => setPrStage(1)}>
                  1. Open Pull Request
                </button>
                <button type="button" className="k-btn k-btn-green" disabled={prStage !== 1} onClick={() => setPrStage(2)}>
                  2. Approve Review ✓
                </button>
                <span className="k-confetti-wrap">
                  <button type="button" className="k-btn k-btn-purple" disabled={prStage !== 2} onClick={() => setPrStage(3)}>
                    3. Merge into main
                  </button>
                  <ConfettiBurst show={prStage === 3} />
                </span>
                <button type="button" className="k-btn k-btn-ghost" onClick={() => setPrStage(0)}>
                  Reset
                </button>
              </div>

              <div className="k-anim k-d3 k-grid-2">
                {/* PR Card */}
                <div className={`k-card ${prStage === 3 ? "k-card-active-purple" : ""}`} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                    <span className={`k-pill ${prStage === 3 ? "k-tonal-purple k-purple" : prStage >= 1 ? "k-tonal-yellow k-yellow" : ""}`}>
                      {prStage === 0 && "Draft Branch"}
                      {prStage === 1 && "OPEN · PR #2"}
                      {prStage === 2 && "APPROVED · PR #2 ✓"}
                      {prStage === 3 && "MERGED · PR #2"}
                    </span>
                    <span style={{ fontFamily: "monospace", fontSize: "0.75rem", color: "var(--k-muted)" }}>feature/theme-toggle &rarr; main</span>
                  </div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 800 }}>feat: add dark/light theme toggle</h3>
                  {prStage >= 1 ? (
                    <div className="k-pop" style={{ padding: "0.8rem", borderRadius: 14, background: "var(--k-content)", fontFamily: "monospace", fontSize: "0.78rem", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                      <div className="k-red">- &lt;div className=&quot;header-actions&quot; /&gt;</div>
                      <div className="k-green">+ &lt;ThemeToggle /&gt;</div>
                      <div className="k-green">+ [data-theme=&quot;dark&quot;] &#123; ... &#125;</div>
                    </div>
                  ) : (
                    <p style={{ fontSize: "0.86rem", color: "var(--k-muted)" }}>
                      Click <strong>1. Open Pull Request</strong> to inspect the green/red code diff.
                    </p>
                  )}
                </div>

                {/* Merge Graph */}
                <div className="k-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.75rem" }}>
                  <strong style={{ fontSize: "0.85rem", color: "var(--k-muted)" }}>Git Branch Graph</strong>
                  <svg viewBox="0 0 340 120" style={{ width: "100%", height: "auto" }} aria-hidden="true">
                    <line x1="20" y1="36" x2="310" y2="36" stroke="var(--g-blue)" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 60 92 L 185 92" fill="none" stroke="var(--g-purple)" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="120" cy="92" r="10" fill="var(--g-purple)" />
                    {prStage === 3 && (
                      <g>
                        <path d="M 185 92 C 225 92, 232 36, 266 36" fill="none" stroke="var(--g-green)" strokeWidth="4.5" strokeLinecap="round" className="k-draw" />
                        <circle cx="266" cy="36" r="13" fill="var(--g-green)" className="k-pop" />
                        <text x="266" y="40" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">M</text>
                      </g>
                    )}
                    <text x="20" y="22" fill="var(--g-blue)" fontSize="12" fontWeight="700">main</text>
                    <text x="60" y="114" fill="var(--g-purple)" fontSize="12" fontWeight="700">feature/theme-toggle</text>
                  </svg>
                  <p style={{ fontSize: "0.82rem", color: "var(--k-muted)" }}>
                    {prStage === 3 ? "Merged cleanly into main!" : "Waiting for review & merge..."}
                  </p>
                </div>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 8: INTERACTIVE BRANCH VS FORK
              ========================================================= */}
          {current === 7 && (
            <>
              <span className="k-anim k-d1 k-eyebrow">The #1 Confusion, Solved</span>
              <h2 className="k-anim k-d2 k-h2">Branch vs. Fork</h2>

              <div className="k-anim k-d3 k-grid-2">
                {/* Branch Card */}
                <div className="k-card k-tonal-blue" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 className="k-blue" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Branch</h3>
                    <span className="k-pill">Same Repo</span>
                  </div>
                  <div style={{ padding: "0.85rem", borderRadius: 16, background: "var(--k-surface)", border: "1px solid var(--k-border)", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    <div style={{ fontSize: "0.78rem", fontFamily: "monospace", color: "var(--k-muted)" }}>Salmanisco/demo</div>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                      <span className="k-pill k-tonal-blue k-blue">main</span>
                      {demoBranches >= 2 && <span className="k-pop k-pill k-tonal-purple k-purple">feat/dark-mode</span>}
                      {demoBranches >= 3 && <span className="k-pop k-pill k-tonal-green k-green">feat/ai-chat</span>}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      type="button"
                      className="k-btn k-btn-blue"
                      disabled={demoBranches >= 3}
                      onClick={() => setDemoBranches((n) => Math.min(3, n + 1))}
                    >
                      + New Branch
                    </button>
                    <button type="button" className="k-btn k-btn-ghost" onClick={() => setDemoBranches(1)}>
                      Reset
                    </button>
                  </div>
                </div>

                {/* Fork Card */}
                <div className="k-card k-tonal-yellow" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 className="k-yellow" style={{ fontSize: "1.4rem", fontWeight: 800 }}>Fork</h3>
                    <span className="k-pill">Forks: {forkCount}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 120, padding: "0.75rem", borderRadius: 14, background: "var(--k-surface)", border: "1px solid var(--k-border)", fontSize: "0.78rem" }}>
                      <div style={{ color: "var(--k-muted)" }}>Instructor</div>
                      <strong>Salmanisco/demo</strong>
                    </div>
                    {forked && (
                      <>
                        <span className="k-yellow" style={{ fontWeight: 800 }}>&rarr;</span>
                        <div className="k-pop" style={{ flex: 1, minWidth: 120, padding: "0.75rem", borderRadius: 14, background: "var(--k-surface)", border: "2px solid var(--g-yellow)", fontSize: "0.78rem" }}>
                          <div className="k-yellow" style={{ fontWeight: 700 }}>Your Account</div>
                          <strong>Student/demo</strong>
                        </div>
                      </>
                    )}
                  </div>
                  {crossPr && (
                    <div className="k-pop k-pill k-tonal-green k-green">
                      ✓ Cross-Repo PR opened: Student/demo &rarr; Salmanisco/demo
                    </div>
                  )}
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <span className="k-confetti-wrap">
                      <button
                        type="button"
                        className="k-btn k-btn-blue"
                        disabled={forked}
                        onClick={() => {
                          setForked(true);
                          setForkCount((c) => c + 1);
                        }}
                      >
                        {forked ? "Forked ✓" : "Fork Repo"}
                      </button>
                      <ConfettiBurst show={forked && !crossPr} />
                    </span>
                    {forked && !crossPr && (
                      <button type="button" className="k-btn k-btn-green" onClick={() => setCrossPr(true)}>
                        Open Cross-Repo PR &rarr;
                      </button>
                    )}
                    <button
                      type="button"
                      className="k-btn k-btn-ghost"
                      onClick={() => {
                        setForked(false);
                        setCrossPr(false);
                      }}
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 9: INTERACTIVE VERCEL DUAL-BROWSER PLAYGROUND
              ========================================================= */}
          {current === 8 && (
            <>
              <span className="k-anim k-d1 k-eyebrow k-eyebrow-green">The Payoff · GitHub &rarr; Vercel</span>
              <h2 className="k-anim k-d2 k-h2">Test on Preview. Ship to Prod.</h2>

              <div className="k-anim k-d3 k-grid-2">
                {/* Production Browser */}
                <div className={`k-browser ${prodDark ? "k-browser-dark" : "k-browser-light"}`}>
                  <div className="k-browser-bar">
                    <div style={{ display: "flex", gap: 5 }}>
                      <span className="k-dot" style={{ background: "#ea4335" }} />
                      <span className="k-dot" style={{ background: "#fbbc04" }} />
                      <span className="k-dot" style={{ background: "#34a853" }} />
                    </div>
                    <span style={{ fontFamily: "monospace" }}>git-github-vercel-demo.vercel.app</span>
                    <strong className="k-green">PROD</strong>
                  </div>
                  <div className="k-deploy-track">
                    <div className={`k-deploy-bar ${vercelState !== "idle" ? "running" : ""}`} />
                  </div>
                  <div style={{ padding: "1.3rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <strong>Production (<code>main</code>)</strong>
                      {vercelState === "merged" ? (
                        <button
                          type="button"
                          className="k-btn k-btn-blue"
                          style={{ padding: "0.3rem 0.75rem", fontSize: "0.74rem" }}
                          onClick={() => setProdDark((d) => !d)}
                        >
                          {prodDark ? "Light Mode" : "Dark Mode"}
                        </button>
                      ) : (
                        <span className="k-pill" style={{ fontSize: "0.72rem" }}>No Dark Mode Yet</span>
                      )}
                    </div>
                    <p style={{ fontSize: "0.84rem", opacity: 0.78 }}>
                      {vercelState === "idle" && "Serving main (v1.1). Click Dark Mode in the Preview browser first!"}
                      {vercelState === "deploying" && "▲ Building Next.js & deploying globally to Vercel Edge..."}
                      {vercelState === "merged" && "✓ Auto-Deployed! Dark Mode is now live in Production — try toggling it!"}
                    </p>
                  </div>
                </div>

                {/* Preview Browser */}
                <div className={`k-browser ${previewDark ? "k-browser-dark" : "k-browser-light"}`}>
                  <div className="k-browser-bar">
                    <div style={{ display: "flex", gap: 5 }}>
                      <span className="k-dot" style={{ background: "#ea4335" }} />
                      <span className="k-dot" style={{ background: "#fbbc04" }} />
                      <span className="k-dot" style={{ background: "#34a853" }} />
                    </div>
                    <span style={{ fontFamily: "monospace" }}>...pr-2-theme-toggle.vercel.app</span>
                    <strong className={vercelState === "merged" ? "k-green" : "k-yellow"}>
                      {vercelState === "merged" ? "MERGED" : "PREVIEW"}
                    </strong>
                  </div>
                  <div className="k-deploy-track" />
                  <div style={{ padding: "1.3rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <strong>Open PR #2 Preview</strong>
                      <button
                        type="button"
                        className="k-btn k-btn-blue"
                        style={{ padding: "0.3rem 0.75rem", fontSize: "0.74rem" }}
                        onClick={() => setPreviewDark((d) => !d)}
                      >
                        {previewDark ? "Light Mode" : "Dark Mode"}
                      </button>
                    </div>
                    <p style={{ fontSize: "0.84rem", opacity: 0.78 }}>
                      Try clicking <strong>Dark Mode</strong> right here! It tests PR #2 safely without touching Production.
                    </p>
                  </div>
                </div>
              </div>

              <div className="k-anim k-d4 k-btn-row">
                <span className="k-confetti-wrap">
                  <button
                    type="button"
                    className="k-btn k-btn-green"
                    disabled={vercelState !== "idle"}
                    onClick={handleVercelMerge}
                  >
                    {vercelState === "idle" && "Merge PR #2 → main (Deploy to Prod)"}
                    {vercelState === "deploying" && "Deploying to Vercel..."}
                    {vercelState === "merged" && "Live in Production ✓"}
                  </button>
                  <ConfettiBurst show={vercelState === "merged"} />
                </span>
                <button
                  type="button"
                  className="k-btn k-btn-ghost"
                  onClick={() => {
                    setVercelState("idle");
                    setProdDark(false);
                    setPreviewDark(false);
                  }}
                >
                  Reset
                </button>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 10: LIVE DEMO PART 1 — VERCEL & MERGE PR #2
              ========================================================= */}
          {current === 9 && (
            <>
              <div className="k-anim k-d1 k-eyebrow k-eyebrow-green">
                <span className="k-dot k-pulse" style={{ background: "var(--g-green)" }} />
                Live Demo · Part 1
              </div>
              <h2 className="k-anim k-d2 k-h1">
                Let&apos;s see it <span className="k-blue">live on Vercel.</span>
              </h2>
              <p className="k-anim k-d2 k-lead">
                Watch <code>main</code> go live on Vercel (no Dark Mode yet) — then merge <strong>PR #2</strong> and watch it update automatically.
              </p>
              <div className="k-anim k-d3 k-grid-4">
                {[
                  { id: "1", tag: "01 · Vercel App", title: "Show Live main", desc: "Open / on Vercel — no Dark Mode yet!" },
                  { id: "2", tag: "02 · GitHub PR #2", title: "Inspect the Diff", desc: "Open PR #2 (feature/theme-toggle)." },
                  { id: "3", tag: "03 · Merge PR #2", title: "Ship Dark Mode", desc: "Merge to main → Vercel auto-deploys." },
                  { id: "4", tag: "04 · Sync Laptop", title: "git pull", desc: "Pull main locally so localhost matches." },
                ].map((step) => {
                  const done = !!checkedAgenda[step.id];
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setCheckedAgenda((p) => ({ ...p, [step.id]: !p[step.id] }))}
                      className={`k-card k-card-interactive ${done ? "k-tonal-green k-card-active-green" : ""}`}
                      style={{ padding: "1.1rem", textAlign: "left" }}
                    >
                      <span className={done ? "k-green" : "k-blue"} style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                        {done ? `${step.tag} ✓` : step.tag}
                      </span>
                      <p style={{ fontWeight: 700, marginTop: "0.25rem", color: "var(--k-ink)" }}>{step.title}</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--k-muted)", marginTop: "0.2rem" }}>{step.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="k-anim k-d4 k-btn-row">
                <Link href="/" className="k-btn k-btn-blue">
                  Open Live Demo App (/) &rarr;
                </Link>
                <a
                  href="https://github.com/Salmanisco/git-github-vercel-demo/pull/2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="k-btn k-btn-ghost"
                >
                  Open PR #2 on GitHub ↗
                </a>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 11: CLASS ACTIVITY — STUDENT CONTRIBUTOR PR TASK
              ========================================================= */}
          {current === 10 && (
            <>
              <div className="k-anim k-d1 k-eyebrow">
                <span className="k-dot k-pulse" style={{ background: "var(--g-blue)" }} />
                Your Turn · Class Activity
              </div>
              <h2 className="k-anim k-d2 k-h2">
                Add your name to the <span className="k-blue">live website!</span>
              </h2>
              <p className="k-anim k-d2 k-lead">
                Everyone creates their own <code>.json</code> file in <code>contributors/</code> — zero merge conflicts.
              </p>

              <div className="k-anim k-d3 k-grid-3">
                <div className="k-card k-tonal-blue" style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <span className="k-blue" style={{ fontSize: "0.76rem", fontWeight: 700, textTransform: "uppercase" }}>Step 1 · Fork &amp; New File</span>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800 }}>Open the 1-Click Link</h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--k-muted)" }}>
                    GitHub automatically <strong>forks</strong> the repo into your account and opens a new file inside <code>contributors/</code>.
                  </p>
                </div>

                <div className="k-card" style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <span className="k-purple" style={{ fontSize: "0.76rem", fontWeight: 700, textTransform: "uppercase" }}>Step 2 · Name &amp; Paste</span>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800 }}><code>your-name.json</code></h3>
                  <pre style={{ margin: 0, padding: "0.7rem", borderRadius: 12, background: "var(--k-content)", border: "1px solid var(--k-border)", fontSize: "0.75rem", overflowX: "auto", textAlign: "left" }}>
{`{
  "name": "Your Name",
  "role": "Student",
  "note": "My first PR!"
}`}
                  </pre>
                </div>

                <div className="k-card k-tonal-green" style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <span className="k-green" style={{ fontSize: "0.76rem", fontWeight: 700, textTransform: "uppercase" }}>Step 3 · Submit PR</span>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800 }}>Open Pull Request</h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--k-muted)" }}>
                    Click <strong>Commit changes...</strong> &rarr; <strong>Propose changes</strong> &rarr; <strong>Create pull request</strong>.
                  </p>
                </div>
              </div>

              <div className="k-anim k-d4 k-btn-row">
                <a
                  href="https://github.com/Salmanisco/git-github-vercel-demo/new/main/contributors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="k-btn k-btn-blue"
                >
                  Open New Contributor Page ↗
                </a>
                <button
                  type="button"
                  className="k-btn k-btn-ghost"
                  onClick={() =>
                    copyText(
                      "student-link",
                      "https://github.com/Salmanisco/git-github-vercel-demo/new/main/contributors"
                    )
                  }
                >
                  {copiedKey === "student-link" ? "Copied Student Link ✓" : "Copy 1-Click Student Link"}
                </button>
                <button
                  type="button"
                  className="k-btn k-btn-ghost"
                  onClick={() =>
                    copyText(
                      "json-template",
                      '{\n  "name": "Your Name",\n  "role": "Student",\n  "note": "My first PR!"\n}'
                    )
                  }
                >
                  {copiedKey === "json-template" ? "Copied JSON ✓" : "Copy JSON Template"}
                </button>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 12: LIVE DEMO PART 2 — REJECT ONE & BULK MERGE
              ========================================================= */}
          {current === 11 && (
            <>
              <div className="k-anim k-d1 k-eyebrow k-eyebrow-green">
                <span className="k-dot k-pulse" style={{ background: "var(--g-green)" }} />
                Live Demo · Part 2 — GitHub UI &amp; Antigravity
              </div>
              <h2 className="k-anim k-d2 k-h2">
                Time to review <span className="k-blue">your Pull Requests.</span>
              </h2>
              <p className="k-anim k-d2 k-lead">
                Switching to GitHub UI + Antigravity to review, reject one, bulk merge the rest, and watch Vercel redeploy!
              </p>

              <div className="k-anim k-d3 k-grid-3">
                <div className="k-card" style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                  <span className="k-blue" style={{ fontSize: "0.76rem", fontWeight: 700, textTransform: "uppercase" }}>1 · GitHub UI</span>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800 }}>Show All Open PRs</h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--k-muted)" }}>
                    Inspect the live Pull Requests queue on GitHub and click into student submissions.
                  </p>
                </div>

                <div className="k-card k-tonal-red" style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                  <span className="k-red" style={{ fontSize: "0.76rem", fontWeight: 700, textTransform: "uppercase" }}>2 · Code Review Gate</span>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800 }}>Close One PR Live</h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--k-muted)" }}>
                    <em>&quot;I don&apos;t like this name — rejecting this PR!&quot;</em> Leave a comment &amp; click <strong>Close pull request</strong>.
                  </p>
                </div>

                <div className="k-card k-tonal-green" style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                  <span className="k-green" style={{ fontSize: "0.76rem", fontWeight: 700, textTransform: "uppercase" }}>3 · Antigravity + Vercel</span>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800 }}>Bulk Merge &amp; Redeploy</h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--k-muted)" }}>
                    Tell Antigravity to merge all remaining PRs &rarr; wait ~15s for Vercel &rarr; refresh Contributors Wall!
                  </p>
                </div>
              </div>

              <div className="k-anim k-d4 k-terminal">
                <div>
                  <span className="k-terminal-prompt">Antigravity &gt;</span>
                  Bulk merge all remaining open PRs on Salmanisco/git-github-vercel-demo, then run git pull origin main locally.
                </div>
              </div>

              <div className="k-anim k-d4 k-btn-row">
                <a
                  href="https://github.com/Salmanisco/git-github-vercel-demo/pulls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="k-btn k-btn-blue"
                >
                  Open GitHub Pull Requests ↗
                </a>
                <button
                  type="button"
                  className="k-btn k-btn-ghost"
                  onClick={() =>
                    copyText(
                      "bulk-prompt",
                      "Bulk merge all remaining open PRs on Salmanisco/git-github-vercel-demo, then run git pull origin main locally."
                    )
                  }
                >
                  {copiedKey === "bulk-prompt" ? "Copied Prompt ✓" : "Copy Antigravity Bulk-Merge Prompt"}
                </button>
                <Link href="/#contributors-section" className="k-btn k-btn-green">
                  Open Contributors Wall &rarr;
                </Link>
              </div>
            </>
          )}

          {/* =========================================================
              SLIDE 13: WORKSHOP WRAP-UP
              ========================================================= */}
          {current === 12 && (
            <>
              <div className="k-anim k-d1 k-eyebrow k-eyebrow-green">
                <span className="k-dot k-pulse" style={{ background: "var(--g-green)" }} />
                Workshop Complete
              </div>
              <h2 className="k-anim k-d2 k-h1">
                You just shipped to <span className="k-green">Production.</span>
              </h2>
              <p className="k-anim k-d2 k-lead">
                Every Git &amp; GitHub concept you practiced today powers real AI engineering teams:
              </p>

              <div className="k-anim k-d3 k-btn-row" style={{ maxWidth: 780 }}>
                {[
                  "Repo",
                  "Clone",
                  "Fork",
                  "Branch",
                  "Commit",
                  "Push",
                  "Pull Request",
                  "Reject / Merge",
                  "Vercel Deploy",
                  "Pull",
                ].map((term) => (
                  <span key={term} className="k-pill k-tonal-blue k-blue">
                    ✓ {term}
                  </span>
                ))}
              </div>

              <div className="k-anim k-d4 k-btn-row">
                <Link href="/#contributors-section" className="k-btn k-btn-blue">
                  View Live Contributors Wall &rarr;
                </Link>
                <button
                  type="button"
                  className="k-btn k-btn-ghost"
                  onClick={() => copyText("clone-cmd", "gh repo clone Salmanisco/git-github-vercel-demo")}
                >
                  {copiedKey === "clone-cmd" ? "Copied Clone Command ✓" : "Copy: gh repo clone Salmanisco/git-github-vercel-demo"}
                </button>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Floating Bottom Presenter HUD */}
      <footer className="k-hud-wrap">
        <div className="k-hud">
          <Link href="/" className="k-hud-btn" title="Back to Demo App">
            Home
          </Link>
          <button
            type="button"
            className="k-hud-btn"
            disabled={current === 0}
            onClick={() => goTo(current - 1)}
            aria-label="Previous slide"
          >
            &larr;
          </button>

          <div className="k-dots">
            {SLIDE_TITLES.map((title, i) => (
              <button
                key={title}
                type="button"
                title={title}
                aria-label={title}
                className={`k-dot-btn ${i === current ? "active" : ""}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>

          <span style={{ fontFamily: "monospace", fontSize: "0.78rem", fontWeight: 700, color: "var(--k-muted)", padding: "0 0.25rem" }}>
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          <button
            type="button"
            className="k-hud-btn"
            onClick={() => setOverviewOpen(true)}
            title="Slide overview (G)"
          >
            Slides
          </button>

          <button
            type="button"
            className="k-hud-btn k-hud-btn-primary"
            disabled={current === total - 1}
            onClick={() => goTo(current + 1)}
            aria-label="Next slide"
          >
            {current === total - 1 ? "Done" : "Next →"}
          </button>
        </div>
      </footer>

      {/* Slide Overview Modal (Press G) */}
      {overviewOpen && (
        <div className="k-modal-backdrop" onClick={() => setOverviewOpen(false)}>
          <div className="k-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: "1rem" }}>Jump to Slide</strong>
              <button type="button" className="k-hud-btn" onClick={() => setOverviewOpen(false)}>
                Close (Esc)
              </button>
            </div>
            <div className="k-modal-grid">
              {SLIDE_TITLES.map((title, i) => (
                <button
                  key={title}
                  type="button"
                  className={`k-hud-btn ${i === current ? "k-hud-btn-primary" : ""}`}
                  style={{ textAlign: "left", padding: "0.65rem 0.9rem", borderRadius: "12px" }}
                  onClick={() => {
                    goTo(i);
                    setOverviewOpen(false);
                  }}
                >
                  {title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
