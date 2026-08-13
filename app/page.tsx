"use client";

import { useMemo, useState } from "react";

const files = [
  { name: "Overview", icon: "◇" },
  { name: "Architecture", icon: "⌘" },
  { name: "Quickstart", icon: "→" },
  { name: "Authentication", icon: "⌁" },
  { name: "API reference", icon: "{ }" },
];

const sections = [
  { id: "overview", label: "What this module does" },
  { id: "workflow", label: "Request lifecycle" },
  { id: "example", label: "Try an example" },
  { id: "notes", label: "Implementation notes" },
];

const defaultCode = `import { createClient } from "@atlas/sdk";

const atlas = createClient({
  repository: "acme/platform",
  branch: "main",
});

const docs = await atlas.generate({
  scope: "src/auth",
  format: "mdx",
});

console.log(docs.summary);`;

function Icon({ children }: { children: React.ReactNode }) {
  return <span className="icon">{children}</span>;
}

export default function Home() {
  const [activeFile, setActiveFile] = useState("Overview");
  const [activeSection, setActiveSection] = useState("overview");
  const [code, setCode] = useState(defaultCode);
  const [status, setStatus] = useState<"idle" | "running" | "done">("idle");
  const [copied, setCopied] = useState(false);
  const [panel, setPanel] = useState(false);
  const lineCount = useMemo(() => code.split("\n").length, [code]);

  const runCode = () => {
    setStatus("running");
    window.setTimeout(() => setStatus("done"), 850);
  };

  const copyCode = async () => {
    await navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const jumpTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">C<span>A</span></span>
          <span>CodeAtlas</span>
        </div>
        <div className="repo-switcher">
          <span className="repo-icon">⌘</span>
          <span>acme / platform</span>
          <span className="muted">main</span>
          <span className="chevron">⌄</span>
        </div>
        <nav className="header-actions" aria-label="Product actions">
          <button className="icon-button" aria-label="Search">⌕</button>
          <button className="icon-button" aria-label="Notifications">○</button>
          <div className="avatar">AK</div>
        </nav>
      </header>

      <aside className="sidebar">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">WORKSPACE</span>
            <strong>Platform docs</strong>
          </div>
          <button aria-label="Workspace options">•••</button>
        </div>

        <nav className="file-nav" aria-label="Documentation">
          {files.map((file) => (
            <button
              key={file.name}
              className={activeFile === file.name ? "active" : ""}
              onClick={() => setActiveFile(file.name)}
            >
              <Icon>{file.icon}</Icon>
              {file.name}
              {file.name === "API reference" && <span className="count">24</span>}
            </button>
          ))}
        </nav>

        <div className="tree">
          <p><span>⌄</span> src</p>
          <p className="level-one"><span>⌄</span> auth</p>
          <button className="level-two selected">session.ts</button>
          <button className="level-two">middleware.ts</button>
          <p className="level-one"><span>›</span> billing</p>
          <p className="level-one"><span>›</span> api</p>
        </div>

        <div className="sync-card">
          <div className="sync-row">
            <span className="pulse" />
            <span>Documentation current</span>
          </div>
          <p>Synced with main · 2m ago</p>
          <button onClick={() => setPanel(true)}>View generation log →</button>
        </div>
      </aside>

      <article className="document">
        <div className="breadcrumb"><span>src</span><b>/</b><span>auth</span><b>/</b><strong>session.ts</strong></div>

        <div className="document-head">
          <div>
            <div className="type-row"><span className="ts-badge">TS</span><span>Module documentation</span></div>
            <h1>Session management</h1>
            <p className="lede">Creates, validates, and refreshes authenticated user sessions across the platform.</p>
          </div>
          <div className="doc-actions">
            <button onClick={() => setPanel(true)}>⌁ Ask Atlas</button>
            <button className="primary" onClick={() => setPanel(true)}>↻ Regenerate</button>
          </div>
        </div>

        <div className="meta-row">
          <span><b className="status-dot" /> Generated from 3 files</span>
          <span>Updated 2 minutes ago</span>
          <span className="confidence">97% confidence</span>
        </div>

        <section id="overview" className="doc-section">
          <span className="section-number">01</span>
          <div>
            <h2>What this module does</h2>
            <p>The session module is the trust boundary between incoming requests and authenticated platform features. It signs short-lived access tokens, rotates refresh tokens, and invalidates compromised sessions without interrupting healthy devices.</p>
            <div className="callout">
              <span className="callout-icon">i</span>
              <div><strong>In plain English</strong><p>Every request passes through this module. It checks who the user is and whether their session is still safe to use.</p></div>
            </div>
          </div>
        </section>

        <section id="workflow" className="doc-section">
          <span className="section-number">02</span>
          <div>
            <h2>Request lifecycle</h2>
            <div className="flow">
              <div><span>01</span><strong>Receive</strong><small>Read secure cookie</small></div>
              <i>→</i>
              <div><span>02</span><strong>Verify</strong><small>Validate signature</small></div>
              <i>→</i>
              <div><span>03</span><strong>Resolve</strong><small>Load user context</small></div>
              <i>→</i>
              <div className="success"><span>04</span><strong>Continue</strong><small>Attach session</small></div>
            </div>
          </div>
        </section>

        <section id="example" className="doc-section">
          <span className="section-number">03</span>
          <div>
            <div className="section-title-row">
              <div><h2>Try an example</h2><p>Edit and run this generated example in an isolated environment.</p></div>
              <span className="sandbox-label">SANDBOXED</span>
            </div>
            <div className="code-window">
              <div className="code-toolbar">
                <span><b className="js-dot">TS</b> example.ts</span>
                <div>
                  <button onClick={() => setCode(defaultCode)}>Reset</button>
                  <button onClick={copyCode}>{copied ? "Copied" : "Copy"}</button>
                </div>
              </div>
              <div className="editor-wrap">
                <div className="line-numbers" aria-hidden="true">
                  {Array.from({ length: lineCount }, (_, i) => <span key={i}>{i + 1}</span>)}
                </div>
                <textarea aria-label="Editable TypeScript example" spellCheck={false} value={code} onChange={(e) => setCode(e.target.value)} />
              </div>
              <div className="runner">
                <button onClick={runCode} disabled={status === "running"}><span>▶</span> {status === "running" ? "Running…" : "Run example"}</button>
                <span>Node.js 22</span>
              </div>
              <div className={`console ${status}`}>
                <div><span>OUTPUT</span><span>{status === "done" ? "Completed in 184ms" : "Ready"}</span></div>
                {status === "done" ? (
                  <pre><b>✓</b> Documentation generated successfully{"\n"}<span>12 modules · 38 symbols · 4 examples validated</span></pre>
                ) : <p>Run the example to validate its output.</p>}
              </div>
            </div>
          </div>
        </section>

        <section id="notes" className="doc-section">
          <span className="section-number">04</span>
          <div>
            <h2>Implementation notes</h2>
            <ul className="notes-list">
              <li><span>↳</span><div><strong>Rotation is atomic</strong><p>Refresh tokens are invalidated in the same transaction that creates their replacement.</p></div></li>
              <li><span>↳</span><div><strong>Failures are intentionally generic</strong><p>Authentication errors never reveal whether a user or session exists.</p></div></li>
            </ul>
          </div>
        </section>
      </article>

      <aside className="outline">
        <span className="eyebrow">ON THIS PAGE</span>
        <nav>
          {sections.map((section) => (
            <button key={section.id} className={activeSection === section.id ? "active" : ""} onClick={() => jumpTo(section.id)}>
              {section.label}
            </button>
          ))}
        </nav>
        <div className="quality">
          <span>DOC QUALITY</span>
          <strong>Excellent <b>97</b></strong>
          <div><i style={{ width: "97%" }} /></div>
          <p>All public symbols are documented and examples pass.</p>
        </div>
      </aside>

      {panel && (
        <div className="modal-backdrop" onMouseDown={() => setPanel(false)}>
          <section className="modal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Atlas activity">
            <button className="modal-close" onClick={() => setPanel(false)}>×</button>
            <span className="eyebrow">ATLAS ACTIVITY</span>
            <h2>Documentation is current.</h2>
            <p>The repository graph was analyzed successfully. All code examples compile and public symbols are covered.</p>
            <div className="activity-item"><span>✓</span><div><strong>Repository analyzed</strong><small>1,284 files · 38 public symbols</small></div></div>
            <div className="activity-item"><span>✓</span><div><strong>Examples validated</strong><small>4 isolated runs completed</small></div></div>
            <button className="primary modal-action" onClick={() => setPanel(false)}>Done</button>
          </section>
        </div>
      )}
    </main>
  );
}
