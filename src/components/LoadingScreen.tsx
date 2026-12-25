"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GitCommitIcon, GitHubMark } from "./icons";
import { CENTER_OCTOCAT, LOADER_OCTOCATS } from "./octocats";

interface LoadingScreenProps {
  messages: string[];
}

export default function LoadingScreen({ messages }: LoadingScreenProps) {
  const [messageIndex, setMessageIndex] = useState<number>(0);
  const year = new Date().getFullYear();

  useEffect(() => {
    if (messageIndex < messages.length - 1) {
      const timer = setTimeout(() => setMessageIndex((prev) => prev + 1), 2000);
      return () => clearTimeout(timer);
    }
  }, [messageIndex, messages.length]);

  return (
    <div className="status-shell">
      <nav className="nav-shell">
        <Link className="brand" href="/" aria-label="GitHub Wrapped home">
          <span className="brand-mark">
            <GitHubMark size={19} />
          </span>
          <span>GITHUB / WRAPPED</span>
        </Link>
        <div className="nav-meta">
          <span>{year} EDITION</span>
        </div>
      </nav>
      <div className="status-body">
        <div className="hero-grid" aria-hidden="true" />
        <div className="status-card">
          <div className="octocat-loader" aria-hidden="true">
            <div className="octocat-loader-stickers">
              {LOADER_OCTOCATS.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="octocat-sticker"
                  style={{
                    animationDelay: `${-i * 0.55}s`,
                    animationDuration: `${(3.2 + i * 0.4).toFixed(2)}s`,
                  }}
                />
              ))}
            </div>
            <div className="octocat-loader-core">
              <div className="octocat-loader-ring" />
              <div className="octocat-loader-inner">
                <img src={CENTER_OCTOCAT} alt="" />
              </div>
            </div>
          </div>
          <div className="status-kicker" style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
            <GitCommitIcon size={13} /> FETCHING PUBLIC DATA
          </div>
          <p className="status-title">{messages[messageIndex]}</p>
          <p className="status-sub">HANG TIGHT &middot; {year} EDITION</p>
        </div>
      </div>
    </div>
  );
}
