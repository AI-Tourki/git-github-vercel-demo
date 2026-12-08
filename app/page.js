import ConceptCards from "../components/ConceptCards";
import ThemeToggle from "../components/ThemeToggle";
import { getContributors } from "../lib/contributors";

export default function HomePage() {
  const contributors = getContributors();
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-title">git-github-vercel-demo</span>
            <span className="badge">Next.js · Branch: main</span>
          </div>
          <div className="header-actions">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <p className="eyebrow">Live Workshop Demo · Next.js</p>
          <h1>Git, GitHub &amp; Vercel — From First Commit to Production</h1>
          <p className="hero-subtitle">
            A minimal Next.js App Router demo designed to show <code>main</code>,{" "}
            <strong>branches</strong>, <strong>push</strong>, <strong>pull</strong>,{" "}
            <strong>Pull Requests</strong>, <strong>merge</strong>, <strong>fork</strong>,
            and automatic <strong>Vercel</strong> deployments.
          </p>
          <div className="hero-links">
            <a
              className="btn btn-primary"
              href="https://github.com/Salmanisco/git-github-vercel-demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Repo on GitHub
            </a>
            <a
              className="btn btn-secondary"
              href="https://github.com/Salmanisco/git-github-vercel-demo/pulls"
              target="_blank"
              rel="noopener noreferrer"
            >
              Inspect Pull Requests
            </a>
            <a className="btn btn-secondary" href="/slides">
              Open Keynote Slides
            </a>
          </div>
        </section>

        <section className="workflow-section" aria-labelledby="workflow-heading">
          <h2 id="workflow-heading">How Git, GitHub &amp; Vercel Fit Together</h2>
          <div className="pipeline">
            <div className="pipe-step">
              <span className="pipe-num">1</span>
              <strong>Fork / Clone</strong>
              <span>Get your own copy</span>
            </div>
            <span className="pipe-arrow" aria-hidden="true">&rarr;</span>
            <div className="pipe-step">
              <span className="pipe-num">2</span>
              <strong>Branch</strong>
              <span>Isolate your work</span>
            </div>
            <span className="pipe-arrow" aria-hidden="true">&rarr;</span>
            <div className="pipe-step">
              <span className="pipe-num">3</span>
              <strong>Commit &amp; Push</strong>
              <span>Save to GitHub</span>
            </div>
            <span className="pipe-arrow" aria-hidden="true">&rarr;</span>
            <div className="pipe-step highlight">
              <span className="pipe-num">4</span>
              <strong>Pull Request</strong>
              <span>Vercel Preview URL</span>
            </div>
            <span className="pipe-arrow" aria-hidden="true">&rarr;</span>
            <div className="pipe-step highlight-prod">
              <span className="pipe-num">5</span>
              <strong>Merge to main</strong>
              <span>Vercel Production</span>
            </div>
            <span className="pipe-arrow" aria-hidden="true">&rarr;</span>
            <div className="pipe-step">
              <span className="pipe-num">6</span>
              <strong>git pull</strong>
              <span>Sync local machine</span>
            </div>
          </div>
        </section>

        <section className="concepts-section" aria-labelledby="concepts-heading">
          <div className="section-header">
            <h2 id="concepts-heading">Core Git &amp; GitHub Concepts</h2>
            <p>Click any command to copy it to your clipboard.</p>
          </div>
          <ConceptCards />
        </section>

        <section
          id="contributors-section"
          className="contributors-section"
          aria-labelledby="contributors-heading"
        >
          <div className="section-header">
            <h2 id="contributors-heading">Live Contributors Wall</h2>
            <p>
              Fork this repo or add <code>contributors/your-name.json</code> directly
              on GitHub to open a conflict-free Pull Request!
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              <a
                className="btn btn-primary"
                href="https://github.com/Salmanisco/git-github-vercel-demo/new/main/contributors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Add Your Name (Create PR)
              </a>
            </p>
          </div>
          <div id="contributors-list" className="contributors-grid">
            {contributors.map((person, index) => (
              <article key={`${person.name}-${index}`} className="contributor-card">
                <div className="contributor-header">
                  <span className="contributor-name">{person.name}</span>
                  <span className="contributor-role">{person.role}</span>
                </div>
                <p className="contributor-note">{person.note}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>Built with Next.js for live Git, GitHub &amp; Vercel demos.</span>
          <div className="footer-links">
            <a
              href="https://github.com/Salmanisco/git-github-vercel-demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Repo
            </a>
            <a
              href="https://github.com/Salmanisco/git-github-vercel-demo/blob/main/DEMO_GUIDE.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              DEMO_GUIDE.md
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
