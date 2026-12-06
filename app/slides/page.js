"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./slides.css";

const SLIDE_TITLES = [
  "01 · Ship AI Apps Like a Pro",
  "02 · Why AI Builders Need Git",
  "03 · Three Tools, Three Jobs",
  "04 · Repo & Commits",
  "05 · Never Break main",
  "06 · Push Up, Pull Down",
  "07 · Pull Request & Merge",
  "08 · Branch vs. Fork",
  "09 · GitHub → Vercel Magic",
  "10 · Let's See It Live",
];

const COMMITS = [
  { id: "C1", msg: "Initial app" },
  { id: "C2", msg: "Add UI layout" },
  { id: "C3", msg: "Connect AI API" },
  { id: "C4", msg: "Fix mobile view" },
  { id: "C5", msg: "Polish prompts" },
];

export default function SlidesPage() {
  const [current, setCurrent] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [commitCount, setCommitCount] = useState(3);
  const [simState, setSimState] = useState("idle"); // idle | deploying | merged

  const total = SLIDE_TITLES.length;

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
        setCurrent((c) => Math.min(total - 1, c + 1));
      } else if (e.key === "ArrowLeft") {
        setCurrent((c) => Math.max(0, c - 1));
      } else if (
        e.key === " " &&
        document.activeElement?.tagName !== "BUTTON" &&
        document.activeElement?.tagName !== "A"
      ) {
        e.preventDefault();
        setCurrent((c) => Math.min(total - 1, c + 1));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [overviewOpen, total]);

  function handleSimulateMerge() {
    if (simState !== "idle") return;
    setSimState("deploying");
    setTimeout(() => {
      setSimState("merged");
    }, 850);
  }

  return (
    <div className="keynote-root">
      {/* Top Progress Bar */}
      <div className="k-progress-track">
        <div
          className="k-progress-fill"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </div>

      {/* Active Slide Canvas */}
      <main className="k-stage">
        <div key={current} className="k-slide">
          {current === 0 && (
            <>
              <div className="k-anim k-d1 k-eyebrow">
                <span className="k-dot k-pulse" style={{ background: "var(--k-primary)" }} />
                AI App Development · Live Workshop
              </div>
              <h1 className="k-anim k-d2 k-h1">
                Ship AI Apps <span className="k-accent">Like a Pro.</span>
              </h1>
              <p className="k-anim k-d3 k-lead">
                <strong>Git</strong>, <strong>GitHub</strong>, and <strong>Vercel</strong> — the 3
                tools that turn prompts on your laptop into live apps on the web.
              </p>
              <div className="k-anim k-d4 k-pill-row">
                <span className="k-pill">
                  <span className="k-dot" style={{ background: "var(--k-primary)" }} /> Git
                </span>
                <span style={{ color: "var(--k-muted)", fontWeight: 700 }}>&rarr;</span>
                <span className="k-pill">
                  <span className="k-dot" style={{ background: "var(--k-purple)" }} /> GitHub
                </span>
                <span style={{ color: "var(--k-muted)", fontWeight: 700 }}>&rarr;</span>
                <span className="k-pill">
                  <span className="k-dot" style={{ background: "var(--k-success)" }} /> Vercel
                </span>
              </div>
              <p className="k-anim k-d4" style={{ fontSize: "0.82rem", color: "var(--k-muted)" }}>
                Press <strong>Space</strong> or <strong>&rarr;</strong> to begin
              </p>
            </>
          )}

          {current === 1 && (
            <>
              <p className="k-anim k-d1 k-eyebrow">Why This Matters</p>
              <h2 className="k-anim k-d2 k-h2">
                AI writes code fast.<br />
                Sometimes <span className="k-err">too</span> fast.
              </h2>
              <div className="k-anim k-d3 k-grid-2">
                <div className="k-card k-tonal-error" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="k-err" style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase" }}>Without Git</span>
                    <span className="k-pill" style={{ padding: "0.2rem 0.7rem", fontSize: "0.75rem" }}>High Risk</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontFamily: "monospace", fontSize: "0.85rem" }}>
                    <div style={{ padding: "0.6rem 0.85rem", borderRadius: "12px", background: "var(--k-surface)", border: "1px solid var(--k-border)", color: "var(--k-muted)" }}>app_v1/</div>
                    <div style={{ padding: "0.6rem 0.85rem", borderRadius: "12px", background: "var(--k-surface)", border: "1px solid var(--k-border)", color: "var(--k-muted)" }}>app_final_v2/</div>
                    <div style={{ padding: "0.6rem 0.85rem", borderRadius: "12px", background: "var(--k-surface)", border: "1px solid var(--k-error)", color: "var(--k-error)", fontWeight: 700 }}>app_final_AI_BROKE_IT/</div>
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--k-muted)" }}>
                    One bad AI prompt overwrites working code—with no clean undo.
                  </p>
                </div>

                <div className="k-card k-tonal-success" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="k-ok" style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase" }}>With Git</span>
                    <span className="k-pill k-ok" style={{ padding: "0.2rem 0.7rem", fontSize: "0.75rem" }}>Undo Anytime</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "1.2rem 0" }}>
                    {["C1", "C2", "C3"].map((id, i) => (
                      <div key={id} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "none", gap: "0.5rem" }}>
                        <div style={{ width: 42, height: 42, borderRadius: "999px", background: i === 2 ? "var(--k-primary)" : "var(--k-success)", color: "var(--k-primary-fg)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.82rem", flexShrink: 0 }}>
                          {id}
                        </div>
                        {i < 2 && <div style={{ flex: 1, height: 4, borderRadius: 999, background: "var(--k-success)" }} />}
                      </div>
                    ))}
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "var(--k-muted)" }}>
                    Every step is a clean checkpoint. Experiment boldly, roll back in one click.
                  </p>
                </div>
              </div>
              <p className="k-anim k-d4" style={{ color: "var(--k-muted)", fontSize: "0.98rem" }}>
                Think of Git as your <strong style={{ color: "var(--k-ink)" }}>time machine</strong> before every big AI prompt.
              </p>
            </>
          )}

          {current === 2 && (
            <>
              <p className="k-anim k-d1 k-eyebrow">The Big Picture</p>
              <h2 className="k-anim k-d2 k-h2">Three Tools. Three Jobs.</h2>
              <div className="k-anim k-d3 k-grid-3">
                <div className="k-card" style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <span className="k-accent" style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>1 · On Your Laptop</span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800 }}>Git</h3>
                  <p style={{ fontSize: "0.92rem", color: "var(--k-muted)" }}>
                    Saves checkpoints and creates safe draft branches right on your machine.
                  </p>
                </div>
                <div className="k-card" style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <span className="k-purp" style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>2 · In The Cloud</span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800 }}>GitHub</h3>
                  <p style={{ fontSize: "0.92rem", color: "var(--k-muted)" }}>
                    Stores your code online, powers Pull Requests &amp; reviews, and lets you fork templates.
                  </p>
                </div>
                <div className="k-card" style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <span className="k-ok" style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase" }}>3 · Live On The Web</span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800 }}>Vercel</h3>
                  <p style={{ fontSize: "0.92rem", color: "var(--k-muted)" }}>
                    Watches your GitHub repo and auto-publishes every update to a live public URL.
                  </p>
                </div>
              </div>
              <p className="k-anim k-d4" style={{ color: "var(--k-muted)", fontSize: "0.98rem" }}>
                Build with <strong style={{ color: "var(--k-ink)" }}>Git</strong> &rarr; Store on{" "}
                <strong style={{ color: "var(--k-ink)" }}>GitHub</strong> &rarr; Publish automatically with{" "}
                <strong style={{ color: "var(--k-ink)" }}>Vercel</strong>.
              </p>
            </>
          )}

          {current === 3 && (
            <>
              <p className="k-anim k-d1 k-eyebrow">Lingo · Part 1</p>
              <h2 className="k-anim k-d2 k-h2">Repo &amp; Commits</h2>
              <p className="k-anim k-d2 k-lead">
                A <strong>Repo</strong> is your project folder + full history. A <strong>Commit</strong> is one labeled save point.
              </p>
              <div className="k-anim k-d3 k-card" style={{ width: "100%", maxWidth: 840, display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontFamily: "monospace", fontSize: "0.85rem", color: "var(--k-muted)" }}>
                    repo: <strong style={{ color: "var(--k-ink)" }}>git-github-vercel-demo</strong>
                  </span>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      type="button"
                      className="k-btn k-btn-primary"
                      disabled={commitCount >= 5}
                      onClick={() => setCommitCount((c) => Math.min(5, c + 1))}
                    >
                      {commitCount >= 5 ? "5 Commits Saved ✓" : "+ Make a Commit"}
                    </button>
                    <button
                      type="button"
                      className="k-btn k-btn-ghost"
                      onClick={() => setCommitCount(3)}
                    >
                      Reset
                    </button>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", overflowX: "auto", padding: "0.75rem 0.25rem" }}>
                  {COMMITS.slice(0, commitCount).map((c, i) => (
                    <div key={c.id} style={{ display: "flex", alignItems: "center", flex: i < commitCount - 1 ? 1 : "none", gap: "0.5rem" }}>
                      <div className="k-pop" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", flexShrink: 0 }}>
                        <div style={{ width: 48, height: 48, borderRadius: "999px", background: "var(--k-primary)", color: "var(--k-primary-fg)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.85rem" }}>
                          {c.id}
                        </div>
                        <span style={{ fontSize: "0.78rem", color: "var(--k-muted)", whiteSpace: "nowrap" }}>{c.msg}</span>
                      </div>
                      {i < commitCount - 1 && <div style={{ flex: 1, minWidth: 24, height: 4, borderRadius: 999, background: "var(--k-primary)" }} />}
                    </div>
                  ))}
                </div>
              </div>
              <div className="k-anim k-d4 k-cmd">
                git commit -m <span className="k-accent">&quot;feat: add AI chat window&quot;</span>
              </div>
            </>
          )}

          {current === 4 && (
            <>
              <p className="k-anim k-d1 k-eyebrow">Lingo · Part 2</p>
              <h2 className="k-anim k-d2 k-h2">
                Never break <code>main</code>.
              </h2>
              <p className="k-anim k-d2 k-lead">
                <code>main</code> is what real users see. A <strong>Branch</strong> is your safe sandbox for testing new ideas.
              </p>
              <div className="k-anim k-d3 k-card" style={{ width: "100%", maxWidth: 860, overflowX: "auto" }}>
                <svg viewBox="0 0 760 220" style={{ width: "100%", minWidth: 580, height: "auto" }} role="img" aria-label="main branch vs feature branch diagram">
                  <line x1="60" y1="74" x2="540" y2="74" stroke="var(--k-primary)" strokeWidth="5" strokeLinecap="round" className="k-draw" />
                  <circle cx="90" cy="74" r="14" fill="var(--k-primary)" />
                  <text x="90" y="78" textAnchor="middle" fill="var(--k-primary-fg)" fontSize="12" fontWeight="700">C1</text>
                  <circle cx="230" cy="74" r="14" fill="var(--k-primary)" />
                  <text x="230" y="78" textAnchor="middle" fill="var(--k-primary-fg)" fontSize="12" fontWeight="700">C2</text>
                  <circle cx="430" cy="74" r="14" fill="var(--k-primary)" />
                  <text x="430" y="78" textAnchor="middle" fill="var(--k-primary-fg)" fontSize="12" fontWeight="700">C3</text>
                  <text x="90" y="46" fill="var(--k-primary)" fontSize="13" fontWeight="700">main branch (Live)</text>

                  <rect x="556" y="48" width="176" height="52" rx="14" fill="var(--k-content)" stroke="var(--k-success)" strokeWidth="2.5" />
                  <circle cx="580" cy="74" r="6" fill="var(--k-success)" className="k-pulse" />
                  <text x="598" y="70" fill="var(--k-success)" fontSize="13" fontWeight="700">Vercel Production</text>
                  <text x="598" y="88" fill="var(--k-muted)" fontSize="12">Always working</text>

                  <path d="M 244 74 C 295 74, 305 162, 370 162 L 540 162" fill="none" stroke="var(--k-purple)" strokeWidth="4.5" strokeLinecap="round" className="k-draw-slow" />
                  <circle cx="410" cy="162" r="14" fill="var(--k-purple)" />
                  <text x="410" y="166" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">F1</text>
                  <circle cx="510" cy="162" r="14" fill="var(--k-purple)" />
                  <text x="510" y="166" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">F2</text>
                  <text x="365" y="198" fill="var(--k-purple)" fontSize="13" fontWeight="700">feature/theme-toggle (Safe Sandbox)</text>
                </svg>
              </div>
              <div className="k-anim k-d4 k-cmd">
                git switch -c <span className="k-purp">feature/theme-toggle</span>
              </div>
            </>
          )}

          {current === 5 && (
            <>
              <p className="k-anim k-d1 k-eyebrow">Lingo · Part 3</p>
              <h2 className="k-anim k-d2 k-h2">Push up. Pull down.</h2>
              <p className="k-anim k-d2 k-lead">How your laptop and GitHub stay in sync.</p>
              <div className="k-anim k-d3 k-grid-2">
                <div className="k-card" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "1rem" }}>
                  <span className="k-eyebrow">Upload to Cloud</span>
                  <svg viewBox="0 0 260 150" style={{ width: "100%", maxWidth: 250, height: "auto" }} aria-hidden="true">
                    <rect x="65" y="10" width="130" height="36" rx="10" fill="var(--k-content)" stroke="var(--k-primary)" strokeWidth="2" />
                    <text x="130" y="33" textAnchor="middle" fill="var(--k-ink)" fontSize="13" fontWeight="700">GitHub (Cloud)</text>
                    <line x1="130" y1="104" x2="130" y2="54" stroke="var(--k-primary)" strokeWidth="3.5" className="k-flow-up" />
                    <polygon points="130,48 122,60 138,60" fill="var(--k-primary)" />
                    <rect x="65" y="106" width="130" height="36" rx="10" fill="var(--k-content)" stroke="var(--k-border)" strokeWidth="2" />
                    <text x="130" y="129" textAnchor="middle" fill="var(--k-muted)" fontSize="13" fontWeight="700">Your Laptop</text>
                  </svg>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800 }}>Push</h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--k-muted)" }}>Send your local commits up to GitHub.</p>
                  <span className="k-cmd">git push</span>
                </div>

                <div className="k-card" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "1rem" }}>
                  <span className="k-eyebrow k-eyebrow-success">Download &amp; Sync</span>
                  <svg viewBox="0 0 260 150" style={{ width: "100%", maxWidth: 250, height: "auto" }} aria-hidden="true">
                    <rect x="65" y="10" width="130" height="36" rx="10" fill="var(--k-content)" stroke="var(--k-border)" strokeWidth="2" />
                    <text x="130" y="33" textAnchor="middle" fill="var(--k-muted)" fontSize="13" fontWeight="700">GitHub (Cloud)</text>
                    <line x1="130" y1="48" x2="130" y2="98" stroke="var(--k-success)" strokeWidth="3.5" className="k-flow-down" />
                    <polygon points="130,104 122,92 138,92" fill="var(--k-success)" />
                    <rect x="65" y="106" width="130" height="36" rx="10" fill="var(--k-content)" stroke="var(--k-success)" strokeWidth="2" />
                    <text x="130" y="129" textAnchor="middle" fill="var(--k-ink)" fontSize="13" fontWeight="700">Your Laptop</text>
                  </svg>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800 }}>Pull</h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--k-muted)" }}>Download GitHub&apos;s latest changes to your laptop.</p>
                  <span className="k-cmd">git pull origin main</span>
                </div>
              </div>
            </>
          )}

          {current === 6 && (
            <>
              <p className="k-anim k-d1 k-eyebrow">Lingo · Part 4</p>
              <h2 className="k-anim k-d2 k-h2">Review before you ship.</h2>
              <div className="k-anim k-d3 k-grid-2">
                <div className="k-card" style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                    <span className="k-pill k-warn k-tonal-warning" style={{ padding: "0.25rem 0.75rem", fontSize: "0.78rem" }}>Open PR #2</span>
                    <span style={{ fontFamily: "monospace", fontSize: "0.78rem", color: "var(--k-muted)" }}>feature/theme-toggle &rarr; main</span>
                  </div>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800 }}>feat: add dark/light theme toggle</h3>
                  <div style={{ padding: "0.85rem", borderRadius: "14px", background: "var(--k-content)", border: "1px solid var(--k-border)", fontFamily: "monospace", fontSize: "0.78rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <div className="k-err">- &lt;div className=&quot;header-actions&quot; /&gt;</div>
                    <div className="k-ok">+ &lt;ThemeToggle /&gt;</div>
                    <div className="k-ok">+ [data-theme=&quot;dark&quot;] &#123; ... &#125;</div>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--k-muted)" }}>
                    <strong>Pull Request (PR)</strong> = <em>&quot;Check my green/red diff before it joins <code>main</code>.&quot;</em>
                  </p>
                </div>

                <div className="k-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.9rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="k-pill k-ok k-tonal-success" style={{ padding: "0.25rem 0.75rem", fontSize: "0.78rem" }}>Merge</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--k-muted)" }}>Approved &rarr; Live</span>
                  </div>
                  <svg viewBox="0 0 340 120" style={{ width: "100%", height: "auto" }} aria-hidden="true">
                    <line x1="20" y1="36" x2="310" y2="36" stroke="var(--k-primary)" strokeWidth="4" strokeLinecap="round" className="k-draw" />
                    <path d="M 60 92 L 185 92 C 225 92, 232 36, 266 36" fill="none" stroke="var(--k-success)" strokeWidth="4" strokeLinecap="round" className="k-draw-slow" />
                    <circle cx="120" cy="92" r="10" fill="var(--k-purple)" />
                    <circle cx="266" cy="36" r="13" fill="var(--k-success)" />
                    <text x="266" y="40" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">M</text>
                    <text x="20" y="22" fill="var(--k-primary)" fontSize="12" fontWeight="700">main</text>
                    <text x="60" y="114" fill="var(--k-purple)" fontSize="12" fontWeight="700">feature/theme-toggle</text>
                  </svg>
                  <p style={{ fontSize: "0.85rem", color: "var(--k-muted)" }}>
                    <strong>Merge</strong> = Combining your approved branch cleanly back into <code>main</code>.
                  </p>
                </div>
              </div>
            </>
          )}

          {current === 7 && (
            <>
              <p className="k-anim k-d1 k-eyebrow">The #1 Confusion, Solved</p>
              <h2 className="k-anim k-d2 k-h2">Branch vs. Fork</h2>
              <div className="k-anim k-d3 k-grid-2">
                <div className="k-card k-tonal-primary" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 className="k-accent" style={{ fontSize: "1.45rem", fontWeight: 800 }}>Branch</h3>
                    <span className="k-pill" style={{ padding: "0.2rem 0.75rem", fontSize: "0.75rem" }}>Same Repo</span>
                  </div>
                  <svg viewBox="0 0 320 84" style={{ width: "100%", height: "auto" }} aria-hidden="true">
                    <rect x="4" y="6" width="312" height="72" rx="14" fill="var(--k-surface)" stroke="var(--k-border)" />
                    <text x="18" y="26" fill="var(--k-muted)" fontSize="12" fontWeight="600">Your Project Repo</text>
                    <line x1="20" y1="48" x2="296" y2="48" stroke="var(--k-primary)" strokeWidth="3.5" className="k-draw" />
                    <path d="M 110 48 C 138 48, 145 64, 180 64 L 265 64" fill="none" stroke="var(--k-purple)" strokeWidth="3.5" className="k-draw-slow" />
                    <text x="255" y="40" fill="var(--k-primary)" fontSize="12" fontWeight="700">main</text>
                    <text x="270" y="68" fill="var(--k-purple)" fontSize="12" fontWeight="700">feat</text>
                  </svg>
                  <p style={{ fontSize: "0.9rem", color: "var(--k-muted)" }}>
                    A parallel draft <strong>inside your own or your team&apos;s repo</strong>.
                  </p>
                </div>

                <div className="k-card k-tonal-warning" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h3 className="k-warn" style={{ fontSize: "1.45rem", fontWeight: 800 }}>Fork</h3>
                    <span className="k-pill" style={{ padding: "0.2rem 0.75rem", fontSize: "0.75rem" }}>Copy Another Repo</span>
                  </div>
                  <svg viewBox="0 0 320 84" style={{ width: "100%", height: "auto" }} aria-hidden="true">
                    <rect x="4" y="12" width="124" height="60" rx="14" fill="var(--k-surface)" stroke="var(--k-border)" />
                    <text x="66" y="37" textAnchor="middle" fill="var(--k-muted)" fontSize="12" fontWeight="600">Someone Else</text>
                    <text x="66" y="56" textAnchor="middle" fill="var(--k-ink)" fontSize="12" fontWeight="700">Original Repo</text>
                    <line x1="134" y1="42" x2="180" y2="42" stroke="var(--k-warning)" strokeWidth="3" />
                    <polygon points="186,42 176,36 176,48" fill="var(--k-warning)" />
                    <rect x="192" y="12" width="124" height="60" rx="14" fill="var(--k-surface)" stroke="var(--k-warning)" strokeWidth="2" />
                    <text x="254" y="37" textAnchor="middle" fill="var(--k-warning)" fontSize="12" fontWeight="600">Your Account</text>
                    <text x="254" y="56" textAnchor="middle" fill="var(--k-ink)" fontSize="12" fontWeight="700">Your Own Copy</text>
                  </svg>
                  <p style={{ fontSize: "0.9rem", color: "var(--k-muted)" }}>
                    Copies <strong>someone else&apos;s repo</strong> into your account (AI templates, open source, class demos).
                  </p>
                </div>
              </div>
              <p className="k-anim k-d4" style={{ color: "var(--k-muted)", fontSize: "0.95rem" }}>
                Today, anyone in this room can <strong style={{ color: "var(--k-ink)" }}>Fork</strong> our demo repo in 1 click.
              </p>
            </>
          )}

          {current === 8 && (
            <>
              <p className="k-anim k-d1 k-eyebrow k-eyebrow-success">The Payoff · GitHub &rarr; Vercel</p>
              <h2 className="k-anim k-d2 k-h2">One merge. Live worldwide.</h2>
              <div className="k-anim k-d3 k-grid-2">
                <div className="k-browser">
                  <div className="k-browser-bar">
                    <div style={{ display: "flex", gap: 6 }}>
                      <span className="k-dot" style={{ background: "var(--k-error)" }} />
                      <span className="k-dot" style={{ background: "var(--k-warning)" }} />
                      <span className="k-dot" style={{ background: "var(--k-success)" }} />
                    </div>
                    <span style={{ fontFamily: "monospace", color: "var(--k-muted)" }}>git-github-vercel-demo.vercel.app</span>
                    <span className="k-ok" style={{ fontWeight: 700 }}>PROD</span>
                  </div>
                  <div className="k-deploy-track">
                    <div className={`k-deploy-bar ${simState !== "idle" ? "running" : ""}`} />
                  </div>
                  <div style={{ padding: "1.4rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <strong>Production (<code>main</code>)</strong>
                      <span
                        className="k-pill"
                        style={{
                          padding: "0.2rem 0.7rem",
                          fontSize: "0.75rem",
                          background: simState === "merged" ? "var(--k-primary)" : "var(--k-content)",
                          color: simState === "merged" ? "var(--k-primary-fg)" : "var(--k-ink)",
                        }}
                      >
                        {simState === "merged" ? "Dark Mode LIVE · v1.2" : "Light Mode · v1.1"}
                      </span>
                    </div>
                    <p style={{ fontSize: "0.88rem", color: "var(--k-muted)" }}>
                      {simState === "merged" ? (
                        <><strong className="k-ok">Auto-Deployed!</strong> PR #2 is now live on Production for every user.</>
                      ) : (
                        <>Serving <code>main</code> (includes Merged PR #1: Contributors Wall).</>
                      )}
                    </p>
                  </div>
                </div>

                <div className="k-browser">
                  <div className="k-browser-bar">
                    <div style={{ display: "flex", gap: 6 }}>
                      <span className="k-dot" style={{ background: "var(--k-error)" }} />
                      <span className="k-dot" style={{ background: "var(--k-warning)" }} />
                      <span className="k-dot" style={{ background: "var(--k-success)" }} />
                    </div>
                    <span style={{ fontFamily: "monospace", color: "var(--k-muted)" }}>...pr-2-theme-toggle.vercel.app</span>
                    <span className={simState === "merged" ? "k-ok" : "k-warn"} style={{ fontWeight: 700 }}>
                      {simState === "merged" ? "MERGED" : "PREVIEW"}
                    </span>
                  </div>
                  <div className="k-deploy-track" />
                  <div style={{ padding: "1.4rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <strong>Open PR #2 Preview</strong>
                      <span className="k-pill" style={{ padding: "0.2rem 0.7rem", fontSize: "0.75rem", background: "var(--k-primary)", color: "var(--k-primary-fg)" }}>
                        Dark Mode Toggle
                      </span>
                    </div>
                    <p style={{ fontSize: "0.88rem", color: "var(--k-muted)" }}>
                      {simState === "merged"
                        ? "PR #2 merged into main cleanly."
                        : "Temporary live URL built automatically for feature/theme-toggle."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="k-anim k-d4" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
                <button
                  type="button"
                  className="k-btn k-btn-primary"
                  disabled={simState !== "idle"}
                  onClick={handleSimulateMerge}
                >
                  {simState === "idle"
                    ? "Simulate Merge PR #2 → main"
                    : simState === "deploying"
                    ? "Deploying to Production..."
                    : "Merged & Deployed ✓"}
                </button>
                <button
                  type="button"
                  className="k-btn k-btn-ghost"
                  onClick={() => setSimState("idle")}
                >
                  Reset
                </button>
              </div>
            </>
          )}

          {current === 9 && (
            <>
              <div className="k-anim k-d1 k-eyebrow k-eyebrow-success">
                <span className="k-dot k-pulse" style={{ background: "var(--k-success)" }} />
                Ready for the Live Demo
              </div>
              <h2 className="k-anim k-d2 k-h1">
                Let&apos;s see it <span className="k-accent">live.</span>
              </h2>
              <div className="k-anim k-d3 k-grid-4">
                <div className="k-card" style={{ padding: "1.1rem" }}>
                  <span className="k-accent" style={{ fontSize: "0.75rem", fontWeight: 700 }}>01 · GitHub</span>
                  <p style={{ fontWeight: 700, marginTop: "0.25rem" }}>Tour the Repo</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--k-muted)", marginTop: "0.2rem" }}><code>main</code>, branches, PR #1 &amp; #2.</p>
                </div>
                <div className="k-card" style={{ padding: "1.1rem" }}>
                  <span className="k-accent" style={{ fontSize: "0.75rem", fontWeight: 700 }}>02 · Vercel</span>
                  <p style={{ fontWeight: 700, marginTop: "0.25rem" }}>Import &amp; Deploy</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--k-muted)", marginTop: "0.2rem" }}>Live Production URL in ~10s.</p>
                </div>
                <div className="k-card" style={{ padding: "1.1rem" }}>
                  <span className="k-accent" style={{ fontSize: "0.75rem", fontWeight: 700 }}>03 · PR #2</span>
                  <p style={{ fontWeight: 700, marginTop: "0.25rem" }}>Preview &amp; Merge</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--k-muted)", marginTop: "0.2rem" }}>Ship Dark Mode to Prod.</p>
                </div>
                <div className="k-card" style={{ padding: "1.1rem" }}>
                  <span className="k-accent" style={{ fontSize: "0.75rem", fontWeight: 700 }}>04 · Sync</span>
                  <p style={{ fontWeight: 700, marginTop: "0.25rem" }}>Pull &amp; Fork</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--k-muted)", marginTop: "0.2rem" }}><code>git pull</code> locally + Fork.</p>
                </div>
              </div>
              <div className="k-anim k-d4" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
                <Link href="/" className="k-btn k-btn-primary">
                  Open Live Demo App &rarr;
                </Link>
                <span className="k-cmd">
                  github.com/<strong className="k-accent">Salmanisco/git-github-vercel-demo</strong>
                </span>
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
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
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
                onClick={() => setCurrent(i)}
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
            onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))}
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
              <button
                type="button"
                className="k-hud-btn"
                onClick={() => setOverviewOpen(false)}
              >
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
                    setCurrent(i);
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
