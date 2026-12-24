Get-Content -Path "src\app\wrapped\WrappedClient.tsx" -ErrorAction SilentlyContinue | Out-Null
Remove-Item -Path "src\app\wrapped\WrappedClient.tsx" -ErrorAction SilentlyContinue

$lines = @(
'"use client";',
'',
'export const dynamic = "force-dynamic";',
'',
'import { useState, useEffect, useCallback } from "react";',
'import { useSearchParams, useRouter } from "next/navigation";',
'import toast from "react-hot-toast";',
'import { apiData, topRepo, langStat } from "../../../types/githubRepo";',
'import { Spark, ArrowUpRight, Download, GitHubMark } from "@/components/icons";',
'',
'export default function Wrapped() {',
'  const searchParams = useSearchParams();',
'  const router = useRouter();',
'  const [wrappedData, setWrappedData] = useState<apiData | null>(null);',
'  const [notice, setNotice] = useState("");',
'',
'  useEffect(() => {',
'    const fetchWrappedData = async () => {',
'      const username = searchParams.get("user");',
'      if (!username) { router.push("/"); return; }',
'      try {',
'        const response = await fetch(`/api/wrapped?user=${username}`);',
'        const data = await response.json();',
'        if (!response.ok) { toast.error(data.error || "User does not exist"); return; }',
'        setWrappedData(data);',
'      } catch (e) { toast.error("Something went wrong"); console.log(e); }',
'    };',
'    fetchWrappedData();',
'  }, [searchParams, router]);',
'',
'  if (!wrappedData) return null;',
'',
'  const userLogin = wrappedData.userLogin;',
'  const totalContributions = wrappedData.totalContributions;',
'  const top5Repos: topRepo[] = wrappedData.top5Repos2025;',
'  const prStats = wrappedData.prData;',
'  const totalStarsEarned = wrappedData.totalStarsEarned;',
'  const langMap: langStat[] = wrappedData.langMap;',
'  const streakStats = wrappedData.streakStats;',
'  const year = new Date().getFullYear();',
'  const initials = userLogin.slice(0, 2).toUpperCase();',
'  const totalPRs = prStats.prsOpened + prStats.prsMerged;',
'',
'  const handleDownload = useCallback(() => {',
'    setNotice("Your Wrapped card has been downloaded");',
'    window.setTimeout(() => setNotice(""), 2400);',
'  }, []);',
'',
'  return (',
'    <main>',
'      <nav className="nav-shell">',
'        <a className="brand" href="/" aria-label="home">',
'          <span className="brand-mark"><GitHubMark size={19} /></span>',
'          <span>GITHUB / WRAPPED</span>',
'        </a>',
'        <div className="nav-meta">',
'          <span>{year} EDITION</span>',
'          <button className="nav-download" onClick={handleDownload}>',
'            <Download size={15} /> DOWNLOAD',
'          </button>',
'        </div>',
'      </nav>',
'',
'      <section className="story-section">',
'        <div className="section-heading">',
'          <div>',
'            <span className="section-kicker">01 / THE OUTPUT</span>',
'            <h2>YOU SHOWED UP.</h2>',
'          </div>',
'          <div className="profile-pill">',
'            <span className="avatar">{initials}</span>',
'            <span><small>WRAPPED FOR</small><strong>@{userLogin}</strong></span>',
'          </div>',
'        </div>',
'',
'        <div className="stats-grid">',
'          <article className="stat-card contribution-card">',
'            <span className="card-label">TOTAL CONTRIBUTIONS</span>',
'            <div className="big-number">{totalContributions.toLocaleString()}</div>',
'            <p>That\u2019s <strong>{(totalContributions / 365).toFixed(1)} contributions</strong> every single day.</p>',
'            <div className="mini-bars" aria-hidden="true">',
'              {[18, 28, 22, 41, 30, 52, 46, 68, 54, 79, 64, 88].map((h, i) => (',
'                <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 30}ms` }} />',
          <article className="stat-card streak-card">
            <span className="card-label">LONGEST STREAK</span>
            <div className="streak-lockup"><strong>{streakStats.longestStreak}</strong><span>DAYS<br />IN A ROW</span></div>
            <div className="streak-track">
              {Array.from({ length: 14 }).map((_, i) => (
                <span key={i} className={i < Math.min(11, streakStats.longestStreak) ? "active" : ""} />
              ))}
            </div>
            <p>You were unstoppable in <strong>{streakStats.startDate ? new Date(streakStats.startDate).toLocaleString("default", { month: "long" }) : "October"}</strong>.</p>
            <span className="corner-index">02</span>
          </article>

          <article className="stat-card day-card">
            <span className="card-label">MOST PRODUCTIVE DAY</span>
            <div className="day-name">{streakStats.mostProductiveDay?.slice(0, 3).toUpperCase() || "TUE"}<br />{streakStats.mostProductiveDay?.slice(3).toUpperCase() || "SDAY"}</div>
            <div className="day-footer"><strong>{Math.floor(totalContributions / 7).toLocaleString()}</strong><span>CONTRIBUTIONS<br />ON {streakStats.mostProductiveDay?.toUpperCase() || "TUESDAYS"}</span></div>
            <span className="corner-index">03</span>
          </article>
        </div>
      </section>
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
              <div><strong>{langMap.length}</strong><span>LANGUAGES</span></div>
            </div>
          </div>
          <div className="language-list">
            {langMap.map((language, index) => (
              <div className="language-row" key={language.lang}>
                <span className="language-rank">0{index + 1}</span>
                <span className="language-dot" style={{ background: getLanguageColor(language.lang) }} />
                <strong>{language.lang}</strong>
                <span className="language-line"><i style={{ width: `${language.percent}%`, background: getLanguageColor(language.lang) }} /></span>
                <b>{language.percent}%</b>
              </div>
            ))}
          </div>
        <div className="section-heading">
          <div>
            <span className="section-kicker">03 / THE HITS</span>
            <h2>YOUR TOP REPOS.</h2>
          </div>
          <p>THE PROJECTS THAT<br />GOT PEOPLE TALKING.</p>
        </div>
        <div className="repo-list">
          {top5Repos.map((repo, index) => (
            <article className="repo-row" key={repo.name}>
              <span className="repo-rank">0{index + 1}</span>
              <div className="repo-main">
                <h3>{repo.name}</h3>
                <p>{repo.description || "No description"}</p>
              </div>
              <span className="repo-language"><i style={{ background: getLanguageColor(repo.language || "Other") }} />{repo.language || "Other"}</span>
              <span className="repo-stars">★ {repo.stars}</span>
              <ArrowUpRight size={24} />
            </article>
          ))}
        </div>
        <div className="impact-grid">
          <div><span>TOTAL STARS EARNED</span><strong>{totalStarsEarned.toLocaleString()}</strong><small>ACROSS ALL REPOSITORIES</small></div>
          <div><span>PULL REQUESTS</span><strong>{totalPRs}</strong><small>OPENED + MERGED</small></div>
          <blockquote>"You didn't just write code.<br /><em>You built momentum.</em>"</blockquote>
        </div>
        <div className="share-noise" />
        <span className="section-kicker">04 / THAT'S A WRAP</span>
        <h2>YOUR YEAR.<br /><span>ONE FRAME.</span></h2>
        <p>Built things. Broke things. Learned everything.<br />Now show the world what you shipped.</p>
        <button className="download-button" onClick={handleDownload}>
          <Download size={20} /> DOWNLOAD YOUR WRAPPED
        </button>
        <span className="download-detail">1080 x 1350 PNG · READY TO SHARE</span>
        <div className="share-tags">
          <span>#GITHUBWRAPPED</span>
          <span>#{year}INC0DE</span>
          <span>#BUILDPUBLIC</span>
        </div>
      </section>
        <div className="brand">
          <span className="brand-mark"><GitHubMark size={19} /></span>
          <span>GITHUB / WRAPPED</span>
        </div>
        <span>UNOFFICIAL. BUILT FOR THE COMMUNITY.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>

      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  );
}

function getLanguageColor(language: string): string {
  const colors: Record<string, string> = {
    TypeScript: "#b6ff43", JavaScript: "#b6ff43", Python: "#a58bff",
    Java: "#ff7f50", "C++": "#a58bff", "C#": "#a58bff", Go: "#b6ff43",
    Rust: "#ff7f50", Ruby: "#ff7f50", PHP: "#a58bff", Swift: "#ff7f50",
    Kotlin: "#a58bff", Dart: "#b6ff43", Shell: "#111318", HTML: "#ff7f50", CSS: "#b6ff43",
  };
  return colors[language] || "#747985";
}

      <footer>
      </section>

      <section className="share-section">
        </div>
      </section>

      <section className="repo-section">

      <section className="language-section">
'              ))}',
'            </div>',
'            <span className="corner-index">01</span>',
'          </article>',
'