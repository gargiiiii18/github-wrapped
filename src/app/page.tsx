'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import toast from 'react-hot-toast';
import {
  ArrowUpRight,
  GitBranchIcon,
  GitCommitIcon,
  GitHubMark,
  Spark,
  TerminalIcon,
} from '@/components/icons';
import { CENTER_OCTOCAT, HERO_OCTOCAT } from '@/components/octocats';

const HERO_TILES = Array.from({ length: 84 }, (_, idx) => {
  const hash = (idx * 37 + 13) % 11;
  const level = hash === 0 ? 4 : hash <= 2 ? 3 : hash <= 5 ? 2 : 1;
  const delay = ((idx % 12) * 0.22 + Math.floor(idx / 12) * 0.15).toFixed(2);
  return { level, delay };
});

export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const year = new Date().getFullYear();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = username.trim().replace(/^@/, '');
    if (!clean) {
      toast.error('Please enter a GitHub username');
      return;
    }
    router.push(`/wrapped?user=${encodeURIComponent(clean)}`);
  };

  return (
    <main id="top" className="landing-main">
      <div className="landing-backdrop" aria-hidden="true" />
      <div className="landing-frame">
      <nav className="nav-shell">
        <a className="brand" href="#top" aria-label="GitHub Wrapped home">
          <span className="brand-mark">
            <GitHubMark size={19} />
          </span>
          <span>GITHUB / WRAPPED</span>
        </a>
        <div className="nav-meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
            <GitBranchIcon size={12} /> {year} EDITION
          </span>
        </div>
      </nav>

      <section className="hero hero-landing">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-tiles" aria-hidden="true">
          {HERO_TILES.map((tile, idx) => (
            <span
              key={idx}
              className={`hero-tile level-${tile.level}`}
              style={{ animationDelay: `${tile.delay}s` }}
            />
          ))}
        </div>
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow">
            <Spark size={15} /> YOUR YEAR IN OPEN SOURCE
          </div>
          <h1>
            <span>CODE.</span>
            <span className="outline-word">CREATE.</span>
            <span className="accent-word">REPEAT.</span>
          </h1>
          <p className="hero-description">
            Your commits tell a story. Let&rsquo;s make it worth sharing.
          </p>
          <form className="search-form" onSubmit={handleSubmit}>
            <span className="at">@</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-label="GitHub username"
              placeholder="github username"
              required
            />
            <button type="submit">
              <GitCommitIcon size={14} /> UNWRAP MY YEAR <ArrowUpRight size={17} />
            </button>
          </form>
          <p className="privacy-note" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '2px' }}>
            <TerminalIcon size={11} style={{ marginRight: '6px', color: 'var(--lime)' }} />
            No login required <span>&middot;</span> Public data only <span>&middot;</span> {year} Edition
          </p>
        </div>
        <div className="hero-octocat" aria-hidden="true">
          <div className="hero-octocat-stickers">
            <img src={HERO_OCTOCAT} alt="" className="octocat-sticker" />
          </div>
          <div className="hero-octocat-ring">
            <img src={CENTER_OCTOCAT} alt="" />
          </div>
          <div className="hero-octocat-meta">
            <small>READY TO UNWRAP</small>
            <strong>@{username.trim().replace(/^@/, '') || 'octocat'}</strong>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">
          01 &mdash; {String(year).slice(-2)}
        </div>
      </section>

      <footer>
        <div className="brand">
          <span className="brand-mark">
            <GitHubMark size={19} />
          </span>
          <span>GITHUB / WRAPPED</span>
        </div>
        <span>UNOFFICIAL. BUILT FOR THE COMMUNITY.</span>
      </footer>
      </div>
    </main>
  );
}
