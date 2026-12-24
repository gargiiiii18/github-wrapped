import { FormEvent, useMemo, useState } from "react";

type IconProps = { size?: number; className?: string };

const GitHubMark = ({ size = 24, className = "" }: IconProps) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .7A11.3 11.3 0 0 0 8.4 22.8c.6.1.8-.3.8-.6v-2.3c-3.4.7-4.1-1.4-4.1-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.2-3.2 4.4 4.4 0 0 1 .1-3.2s1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2a4.4 4.4 0 0 1 .1 3.2 4.7 4.7 0 0 1 1.2 3.3c0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.4c0 .3.2.7.8.6A11.3 11.3 0 0 0 12 .7Z" />
  </svg>
);

const ArrowUpRight = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const Download = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
  </svg>
);

const Spark = ({ size = 18 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M12 2c.7 6.4 3.6 9.3 10 10-6.4.7-9.3 3.6-10 10-.7-6.4-3.6-9.3-10-10 6.4-.7 9.3-3.6 10-10Z" />
  </svg>
);

const stats = {
  contributions: 2847,
  stars: 1234,
  pullRequests: 184,
  streak: 47,
  productiveDay: "Tuesday",
  productiveCount: 612,
};

const languages = [
  { name: "TypeScript", percent: 42, color: "#b6ff43" },
  { name: "Python", percent: 28, color: "#a58bff" },
  { name: "Rust", percent: 18, color: "#ff8a5b" },
  { name: "Other", percent: 12, color: "#2e3945" },
];

const repositories = [
  { rank: "01", name: "motion-canvas", description: "Declarative animations for the modern web.", language: "TypeScript", stars: "4.8k", color: "#b6ff43" },
  { rank: "02", name: "tiny-vector", description: "A blazingly fast vector search engine.", language: "Rust", stars: "2.1k", color: "#ff8a5b" },
  { rank: "03", name: "prompt-kit", description: "Composable building blocks for AI apps.", language: "Python", stars: "1.7k", color: "#a58bff" },
];

function MiniBars() {
  const heights = [18, 28, 22, 41, 30, 52, 46, 68, 54, 79, 64, 88, 57, 73, 48, 62, 38, 55, 28, 44, 20, 35, 24, 31];
  return (
    <div className="mini-bars" aria-hidden="true">
      {heights.map((height, index) => (
        <span key={index} style={{ height: `${height}%`, animationDelay: `${index * 30}ms` }} />
      ))}
    </div>
  );
}

function App() {
  const [username, setUsername] = useState("alexchen");
  const [activeUser, setActiveUser] = useState("alexchen");
  const [notice, setNotice] = useState("");
  const year = new Date().getFullYear();
  const initials = useMemo(() => activeUser.slice(0, 2).toUpperCase(), [activeUser]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const clean = username.trim().replace(/^@/, "");
    if (!clean) return;
    setActiveUser(clean);
    setNotice(`Preview refreshed for @${clean}`);
    window.setTimeout(() => setNotice(""), 2400);
  };

  const downloadCard = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const background = ctx.createLinearGradient(0, 0, 1080, 1350);
    background.addColorStop(0, "#10131a");
    background.addColorStop(0.58, "#16122a");
    background.addColorStop(1, "#0a1312");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, 1080, 1350);

    const glow = ctx.createRadialGradient(860, 120, 0, 860, 120, 600);
    glow.addColorStop(0, "rgba(182,255,67,.28)");
    glow.addColorStop(1, "rgba(182,255,67,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1080, 700);

    ctx.strokeStyle = "rgba(255,255,255,.09)";
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, 976, 1246);

    ctx.fillStyle = "#b6ff43";
    ctx.font = "700 26px Arial";
    ctx.fillText(`GITHUB WRAPPED / ${year}`, 90, 116);
    ctx.textAlign = "right";
    ctx.fillStyle = "#a8adb8";
    ctx.fillText(`@${activeUser}`, 990, 116);
    ctx.textAlign = "left";

    ctx.fillStyle = "#f5f7f2";
    ctx.font = "800 92px Arial";
    ctx.fillText("A YEAR OF", 86, 254);
    ctx.fillText("BUILDING.", 86, 350);
    ctx.fillStyle = "#a58bff";
    ctx.fillText("SHIPPING.", 86, 446);
    ctx.fillStyle = "#b6ff43";
    ctx.fillText("REPEATING.", 86, 542);

    const boxes = [
      { x: 86, y: 626, w: 430, h: 222, label: "TOTAL CONTRIBUTIONS", value: stats.contributions.toLocaleString(), color: "#b6ff43" },
      { x: 540, y: 626, w: 454, h: 222, label: "LONGEST STREAK", value: `${stats.streak} days`, color: "#a58bff" },
      { x: 86, y: 872, w: 282, h: 204, label: "STARS EARNED", value: stats.stars.toLocaleString(), color: "#ff8a5b" },
      { x: 391, y: 872, w: 282, h: 204, label: "PULL REQUESTS", value: String(stats.pullRequests), color: "#f5f7f2" },
      { x: 696, y: 872, w: 298, h: 204, label: "BEST DAY", value: "TUE", color: "#b6ff43" },
    ];

    boxes.forEach((box) => {
      ctx.fillStyle = "rgba(255,255,255,.045)";
      ctx.fillRect(box.x, box.y, box.w, box.h);
      ctx.strokeStyle = "rgba(255,255,255,.1)";
      ctx.strokeRect(box.x, box.y, box.w, box.h);
      ctx.fillStyle = "#89909d";
      ctx.font = "700 18px Arial";
      ctx.fillText(box.label, box.x + 28, box.y + 44);
      ctx.fillStyle = box.color;
      ctx.font = box.w < 300 ? "800 50px Arial" : "800 64px Arial";
      ctx.fillText(box.value, box.x + 28, box.y + 135);
    });

    ctx.fillStyle = "#89909d";
    ctx.font = "700 18px Arial";
    ctx.fillText("TOP LANGUAGES", 86, 1140);
    let languageX = 86;
    languages.slice(0, 3).forEach((language) => {
      ctx.fillStyle = language.color;
      ctx.beginPath();
      ctx.arc(languageX + 8, 1192, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f5f7f2";
      ctx.font = "600 24px Arial";
      ctx.fillText(`${language.name} ${language.percent}%`, languageX + 28, 1201);
      languageX += language.name === "TypeScript" ? 270 : 220;
    });
    ctx.fillStyle = "#59606c";
    ctx.font = "600 19px Arial";
    ctx.fillText("Made with GitHub Wrapped", 86, 1260);
    ctx.textAlign = "right";
    ctx.fillText("Keep building what matters.", 994, 1260);

    const link = document.createElement("a");
    link.download = `${activeUser}-github-wrapped-${year}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setNotice("Your Wrapped card has been downloaded");
    window.setTimeout(() => setNotice(""), 2400);
  };

  return (
    <main>
      <nav className="nav-shell">
        <a className="brand" href="#top" aria-label="GitHub Wrapped home">
          <span className="brand-mark"><GitHubMark size={19} /></span>
          <span>GITHUB / WRAPPED</span>
        </a>
        <div className="nav-meta">
          <span>{year} EDITION</span>
          <button className="nav-download" onClick={downloadCard}><Download size={15} /> DOWNLOAD</button>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><Spark size={15} /> YOUR YEAR IN OPEN SOURCE</div>
          <h1>
            <span>CODE.</span>
            <span className="outline-word">CREATE.</span>
            <span className="accent-word">REPEAT.</span>
          </h1>
          <p className="hero-description">Your commits tell a story. Let’s make it worth sharing.</p>
          <form className="search-form" onSubmit={handleSubmit}>
            <span className="at">@</span>
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              aria-label="GitHub username"
              placeholder="github username"
            />
            <button type="submit">UNWRAP MY YEAR <ArrowUpRight size={17} /></button>
          </form>
          <p className="privacy-note">No login required <span>·</span> Public data only <span>·</span> Demo preview</p>
        </div>
        <div className="hero-index" aria-hidden="true">01 — 25</div>
        <div className="scroll-cue" aria-hidden="true"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section className="story-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">01 / THE OUTPUT</span>
            <h2>YOU SHOWED UP.</h2>
          </div>
          <div className="profile-pill">
            <span className="avatar">{initials}</span>
            <span><small>WRAPPED FOR</small><strong>@{activeUser}</strong></span>
          </div>
        </div>

        <div className="stats-grid">
          <article className="stat-card contribution-card">
            <span className="card-label">TOTAL CONTRIBUTIONS</span>
            <div className="big-number">{stats.contributions.toLocaleString()}</div>
            <p>That’s <strong>7.8 contributions</strong> every single day.</p>
            <MiniBars />
            <span className="corner-index">01</span>
          </article>
          <article className="stat-card streak-card">
            <span className="card-label">LONGEST STREAK</span>
            <div className="streak-lockup"><strong>{stats.streak}</strong><span>DAYS<br />IN A ROW</span></div>
            <div className="streak-track">
              {Array.from({ length: 14 }).map((_, i) => <span key={i} className={i < 11 ? "active" : ""} />)}
            </div>
            <p>You were unstoppable in <strong>October.</strong></p>
            <span className="corner-index">02</span>
          </article>
          <article className="stat-card day-card">
            <span className="card-label">MOST PRODUCTIVE DAY</span>
            <div className="day-name">TUES<br />DAY</div>
            <div className="day-footer"><strong>{stats.productiveCount}</strong><span>CONTRIBUTIONS<br />ON TUESDAYS</span></div>
            <span className="corner-index">03</span>
          </article>
        </div>
      </section>

      <section className="language-section">
        <div className="section-heading inverse">
          <div>
            <span className="section-kicker">02 / YOUR TOOLKIT</span>
            <h2>LANGUAGES<br />YOU SPOKE.</h2>
          </div>
          <p>Your code had a vocabulary.<br />These were your favorite words.</p>
        </div>
        <div className="language-layout">
          <div className="donut-wrap">
            <div className="donut">
              <div><strong>4</strong><span>LANGUAGES</span></div>
            </div>
          </div>
          <div className="language-list">
            {languages.map((language, index) => (
              <div className="language-row" key={language.name}>
                <span className="language-rank">0{index + 1}</span>
                <span className="language-dot" style={{ background: language.color }} />
                <strong>{language.name}</strong>
                <span className="language-line"><i style={{ width: `${language.percent}%`, background: language.color }} /></span>
                <b>{language.percent}%</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="repo-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">03 / THE HITS</span>
            <h2>YOUR TOP REPOS.</h2>
          </div>
          <p>THE PROJECTS THAT<br />GOT PEOPLE TALKING.</p>
        </div>
        <div className="repo-list">
          {repositories.map((repo) => (
            <article className="repo-row" key={repo.name}>
              <span className="repo-rank">{repo.rank}</span>
              <div className="repo-main">
                <h3>{repo.name}</h3>
                <p>{repo.description}</p>
              </div>
              <span className="repo-language"><i style={{ background: repo.color }} />{repo.language}</span>
              <span className="repo-stars">★ {repo.stars}</span>
              <ArrowUpRight size={24} />
            </article>
          ))}
        </div>
        <div className="impact-grid">
          <div><span>TOTAL STARS EARNED</span><strong>{stats.stars.toLocaleString()}</strong><small>ACROSS ALL REPOSITORIES</small></div>
          <div><span>PULL REQUESTS</span><strong>{stats.pullRequests}</strong><small>OPENED + MERGED</small></div>
          <blockquote>“You didn’t just write code.<br /><em>You built momentum.</em>”</blockquote>
        </div>
      </section>

      <section className="share-section">
        <div className="share-noise" />
        <span className="section-kicker">04 / THAT’S A WRAP</span>
        <h2>YOUR YEAR.<br /><span>ONE FRAME.</span></h2>
        <p>Built things. Broke things. Learned everything.<br />Now show the world what you shipped.</p>
        <button className="download-button" onClick={downloadCard}><Download size={20} /> DOWNLOAD YOUR WRAPPED</button>
        <span className="download-detail">1080 × 1350 PNG · READY TO SHARE</span>
        <div className="share-tags"><span>#GITHUBWRAPPED</span><span>#{year}INC0DE</span><span>#BUILDPUBLIC</span></div>
      </section>

      <footer>
        <div className="brand"><span className="brand-mark"><GitHubMark size={19} /></span><span>GITHUB / WRAPPED</span></div>
        <span>UNOFFICIAL. BUILT FOR THE COMMUNITY.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  );
}

export default App;
