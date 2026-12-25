"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect, useCallback, useMemo } from "react";
import type { CSSProperties } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { apiData, topRepo, langStat, contributionDay } from "../../../types/githubRepo";
import {
  ArrowUpRight,
  CalendarIcon,
  CodeSquareIcon,
  Download,
  FlameIcon,
  GitBranchIcon,
  GitCommitIcon,
  GitHubMark,
  GitPullRequestIcon,
  RepoIcon,
  StarFillIcon,
} from "@/components/icons";
import LoadingScreen from "@/components/LoadingScreen";
import {
  CENTER_OCTOCAT,
  LANGUAGES_OCTOCATS,
  REPOS_OCTOCATS,
  SHARE_OCTOCATS,
  SHOWED_UP_OCTOCATS,
} from "@/components/octocats";

const THEME_LANG_COLORS = ["#b6ff43", "#a58bff", "#ff8a5b", "#5ce1e6", "#2e3945"];
const TILE_PALETTE = ["#1e222b", "#35531a", "#598f27", "#84cc16", "#b6ff43"];
const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Octocat stickers used on the downloadable card.
// Uses the octocat images in /public so the card shows the full set of stickers.
const OCTOCAT_SRCS = [
  "/bouncercat.png",
  "/cherryontop-o-cat.png",
  "/dodgetocat_v2.png",
  "/github-character.png",
  "/octobiwan.jpg",
  "/octocat_original.png",
  "/okal-eltocat.jpg",
  "/pusheencat.png",
  "/spidertocat.png",
];

function splitDayName(day: string | null): [string, string] {
  if (!day) return ["—", ""];
  const upper = day.toUpperCase();
  if (upper.endsWith("DAY") && upper.length > 3) {
    return [upper.slice(0, -3), "DAY"];
  }
  return [upper, ""];
}

// Performance tier for the year's stats. Low tiers get encouraging words,
// high tiers get praise.
type PerformanceTier = "starter" | "low" | "mid" | "high";

function getPerformanceTier(totalContributions: number, totalStars: number, totalPRs: number): PerformanceTier {
  if (totalContributions === 0 && totalStars === 0 && totalPRs === 0) return "starter";
  if (totalContributions >= 150 || totalStars >= 25 || totalPRs >= 15) return "high";
  if (totalContributions >= 30 || totalStars >= 5 || totalPRs >= 3) return "mid";
  return "low";
}

// Quote shown next to the stars and pull requests on the repos slide.
// It looks only at stars and PRs, the two numbers beside it, so 0 and 0
// always gets an encouraging line.
function getRepoQuote(totalStars: number, totalPRs: number): { main: string; accent: string } {
  if (totalStars === 0 && totalPRs === 0) {
    return { main: "Every great repo starts small.", accent: "Make next year the loud one." };
  }
  if (totalStars >= 25 || totalPRs >= 15) {
    return { main: "You didn't just write code.", accent: "You built momentum." };
  }
  if (totalStars >= 5 || totalPRs >= 3) {
    return { main: "You kept shipping this year.", accent: "Aim even higher next year." };
  }
  return { main: "Small steps still count.", accent: "Keep building next year." };
}

// Headline lines on the downloadable card (white, purple, lime).
const CARD_HEADLINES: Record<PerformanceTier, [string, string, string]> = {
  starter: ["PAUSING.", "PLANNING.", "BEGINNING."],
  low: ["TRYING.", "LEARNING.", "GROWING."],
  mid: ["BUILDING.", "LEARNING.", "SHIPPING."],
  high: ["BUILDING.", "SHIPPING.", "REPEATING."],
};

function getTileColor(count: number, maxCount: number): string {
  if (count <= 0 || maxCount <= 0) return TILE_PALETTE[0];
  const ratio = count / maxCount;
  if (ratio <= 0.25) return TILE_PALETTE[1];
  if (ratio <= 0.5) return TILE_PALETTE[2];
  if (ratio <= 0.75) return TILE_PALETTE[3];
  return TILE_PALETTE[4];
}

function loadCanvasImage(src: string, crossOrigin?: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    if (crossOrigin) {
      img.crossOrigin = crossOrigin;
    }
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Remove the plain white background connected to the image border, so the octocat
// blends into the card. Enclosed white details (eyes, highlights) stay intact.
function stripWhiteBackground(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const offCtx = off.getContext("2d");
  if (!offCtx) return off;
  offCtx.drawImage(img, 0, 0);
  const imageData = offCtx.getImageData(0, 0, w, h);
  const data = imageData.data;

  const isWhite = (idx: number) => {
    const i = idx * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    return min >= 240 && max - min <= 14;
  };

  const visited = new Uint8Array(w * h);
  const stack: number[] = [];
  const seed = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    if (!isWhite(idx)) return;
    visited[idx] = 1;
    stack.push(idx);
  };
  for (let x = 0; x < w; x++) {
    seed(x, 0);
    seed(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    seed(0, y);
    seed(w - 1, y);
  }
  while (stack.length > 0) {
    const idx = stack.pop()!;
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    seed(x + 1, y);
    seed(x - 1, y);
    seed(x, y + 1);
    seed(x, y - 1);
  }

  // Soften the light fringe pixels that touch the removed area.
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const i = idx * 4;
      if (data[i + 3] === 0) continue;
      const touchesClear =
        (x > 0 && data[(idx - 1) * 4 + 3] === 0) ||
        (x < w - 1 && data[(idx + 1) * 4 + 3] === 0) ||
        (y > 0 && data[(idx - w) * 4 + 3] === 0) ||
        (y < h - 1 && data[(idx + w) * 4 + 3] === 0);
      if (!touchesClear) continue;
      const min = Math.min(data[i], data[i + 1], data[i + 2]);
      if (min > 170) {
        data[i + 3] = Math.max(0, Math.min(255, Math.round(((255 - min) / 85) * 255)));
      }
    }
  }

  offCtx.putImageData(imageData, 0, 0);
  return off;
}

// Shrink a large source image to the sticker size in halving steps, so small
// stickers stay sharp on the card canvas.
function downscaleForCanvas(source: HTMLCanvasElement, targetW: number, targetH: number): HTMLCanvasElement {
  let cur: HTMLCanvasElement = source;
  let w = source.width;
  let h = source.height;
  while (w > targetW * 2 || h > targetH * 2) {
    const nw = Math.max(1, Math.round(w / 2));
    const nh = Math.max(1, Math.round(h / 2));
    if (nw === w && nh === h) break;
    const step = document.createElement("canvas");
    step.width = nw;
    step.height = nh;
    const stepCtx = step.getContext("2d");
    if (!stepCtx) break;
    stepCtx.imageSmoothingEnabled = true;
    stepCtx.imageSmoothingQuality = "high";
    stepCtx.drawImage(cur, 0, 0, w, h, 0, 0, nw, nh);
    cur = step;
    w = nw;
    h = nh;
  }
  return cur;
}

// Time each slide stays on screen before it auto-advances (ms).
// The last slide has no auto-advance; its value drives the progress bar only.
const SLIDE_DURATIONS = [7600, 7200, 8200, 9000];
const LAST_SLIDE = SLIDE_DURATIONS.length - 1;

// Tiles of the "wall" that crumbles off each stat card when it reveals.
const CARD_WALL_TILES = Array.from({ length: 30 }, (_, i) => {
  const r1 = ((i * 47) % 23) / 23;
  const r2 = ((i * 71 + 5) % 29) / 29;
  const r3 = ((i * 31 + 11) % 17) / 17;
  return {
    tx: `${Math.round((r1 - 0.5) * 70)}px`,
    ty: `${Math.round(40 + r2 * 150)}px`,
    rot: `${Math.round((r3 - 0.5) * 100)}deg`,
    d: `${(r2 * 0.45 + (i % 5) * 0.05).toFixed(2)}s`,
  };
});

// Replay the card reveal when a stat card is tapped.
function replayReveal(el: HTMLElement | null) {
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.classList.remove("is-revealed");
  void el.offsetWidth;
  el.classList.add("is-revealed");
}

// Count from 0 to value when active turns true.
function CountUp({ value, active, duration = 1400 }: { value: number; active: boolean; duration?: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) {
      setDisplay(0);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, active, duration]);

  return <>{display.toLocaleString()}</>;
}

export default function Wrapped() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [wrappedData, setWrappedData] = useState<apiData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<contributionDay | null>(null);
  const [impactActive, setImpactActive] = useState(false);
  const [slide, setSlide] = useState(0);

  const usernameParam = searchParams.get("user");

  useEffect(() => {
    let active = true;
    const fetchWrappedData = async () => {
      if (!usernameParam) {
        router.push("/");
        return;
      }
      setLoading(true);
      setErrorMsg(null);
      setAvatarFailed(false);
      try {
        const response = await fetch(`/api/wrapped?user=${encodeURIComponent(usernameParam)}`);
        const data = await response.json();
        if (!active) return;
        if (!response.ok) {
          const msg = data.error || "User does not exist";
          toast.error(msg);
          setErrorMsg(msg);
          setLoading(false);
          return;
        }
        setWrappedData(data);
        setLoading(false);
      } catch (e) {
        if (!active) return;
        console.log(e);
        toast.error("Something went wrong");
        setErrorMsg("Failed to fetch GitHub data. Please try again.");
        setLoading(false);
      }
    };
    fetchWrappedData();
    return () => {
      active = false;
    };
  }, [usernameParam, router]);

  // Story layout: the active slide runs its reveal animations, then auto-advances.
  useEffect(() => {
    if (!wrappedData) return;
    const slideEls = Array.from(document.querySelectorAll<HTMLElement>(".story-slide"));
    const active = slideEls[slide];
    if (!active) return;

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
      node.classList.remove("is-visible", "is-revealed");
    });
    setImpactActive(false);

    const revealAll = () => {
      active.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
        node.classList.add("is-visible", "is-revealed");
      });
      if (active.querySelector(".impact-grid")) setImpactActive(true);
    };

    let raf1 = 0;
    let raf2 = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealAll();
    } else {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(revealAll);
      });
    }

    let advanceTimer = 0;
    if (slide < LAST_SLIDE) {
      advanceTimer = window.setTimeout(() => {
        setSlide((s) => (s < LAST_SLIDE ? s + 1 : s));
      }, SLIDE_DURATIONS[slide]);
    }

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(advanceTimer);
    };
  }, [slide, wrappedData]);

  // Arrow keys move between story slides.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setSlide((s) => Math.min(LAST_SLIDE, s + 1));
      if (event.key === "ArrowLeft") setSlide((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const year = new Date().getFullYear();

  const { allDays, maxDayCount, activeDaysCount } = useMemo(() => {
    const days = wrappedData?.contributionsGraph?.weeks?.flatMap((w) => w.contributionDays) ?? [];
    let max = 0;
    let active = 0;
    for (const d of days) {
      if (d.contributionCount > max) max = d.contributionCount;
      if (d.contributionCount > 0) active++;
    }
    return { allDays: days, maxDayCount: max, activeDaysCount: active };
  }, [wrappedData]);

  const miniBars = useMemo(() => {
    if (allDays.length === 0) {
      return [18, 28, 22, 41, 30, 52, 46, 68, 54, 79, 64, 88, 57, 73, 48, 62, 38, 55, 28, 44, 20, 35, 24, 31];
    }
    const bucketCount = 24;
    const bucketSize = Math.max(1, Math.ceil(allDays.length / bucketCount));
    const totals = Array.from({ length: bucketCount }, (_, i) => {
      const slice = allDays.slice(i * bucketSize, (i + 1) * bucketSize);
      return slice.reduce((sum, d) => sum + d.contributionCount, 0);
    });
    const max = Math.max(...totals, 1);
    return totals.map((val) => Math.max(12, Math.round((val / max) * 92)));
  }, [allDays]);

  const productiveCount = useMemo(() => {
    if (!wrappedData?.streakStats?.mostProductiveDay || allDays.length === 0) {
      return 0;
    }
    const targetWeekday = DAYS_OF_WEEK.indexOf(wrappedData.streakStats.mostProductiveDay);
    if (targetWeekday < 0) return 0;
    return allDays
      .filter((d) => d.weekday === targetWeekday)
      .reduce((sum, d) => sum + d.contributionCount, 0);
  }, [wrappedData, allDays]);

  const donutBackground = useMemo(() => {
    const langs = wrappedData?.langMap ?? [];
    if (langs.length === 0) return "#2e3945";
    let cursor = 0;
    const stops = langs.map((item, idx) => {
      const color = THEME_LANG_COLORS[idx % THEME_LANG_COLORS.length];
      const start = cursor;
      const end = Math.min(100, cursor + item.percent);
      cursor = end;
      return `${color} ${start}% ${end}%`;
    });
    if (cursor < 100) {
      stops.push(`#2e3945 ${cursor}% 100%`);
    }
    return `conic-gradient(${stops.join(", ")})`;
  }, [wrappedData]);

  const downloadCard = useCallback(async () => {
    if (!wrappedData) return;

    const loaded = await Promise.all([
      wrappedData.userPfpUrl ? loadCanvasImage(wrappedData.userPfpUrl, "anonymous") : Promise.resolve(null),
      ...OCTOCAT_SRCS.map((src) => loadCanvasImage(src)),
    ]);
    const pfpImg = loaded[0] ?? null;
    const octocatImgs = loaded.slice(1).filter((img): img is HTMLImageElement => img != null && img.naturalWidth > 0);

    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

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
    ctx.font = "700 26px Arial, sans-serif";
    ctx.fillText(`GITHUB WRAPPED / ${year}`, 90, 116);
    ctx.textAlign = "right";
    ctx.fillStyle = "#a8adb8";
    ctx.fillText(`@${wrappedData.userLogin}`, 990, 116);
    ctx.textAlign = "left";

    const cardHeadline =
      CARD_HEADLINES[
        getPerformanceTier(
          wrappedData.totalContributions,
          wrappedData.totalStarsEarned,
          wrappedData.prData.prsOpened + wrappedData.prData.prsMerged
        )
      ];

    ctx.fillStyle = "#f5f7f2";
    ctx.font = "800 92px Arial, sans-serif";
    ctx.fillText("A YEAR OF", 86, 254);
    ctx.fillText(cardHeadline[0], 86, 350);
    ctx.fillStyle = "#a58bff";
    ctx.fillText(cardHeadline[1], 86, 446);
    ctx.fillStyle = "#b6ff43";
    ctx.fillText(cardHeadline[2], 86, 542);

    // Top-right user profile avatar badge
    const pfpCx = 826;
    const pfpCy = 370;
    const pfpR = 160;

    ctx.save();
    ctx.beginPath();
    ctx.arc(pfpCx + 8, pfpCy + 8, pfpR, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(165, 139, 255, 0.35)";
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(pfpCx, pfpCy, pfpR, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (pfpImg && pfpImg.naturalWidth > 0) {
      const scale = Math.max((pfpR * 2) / pfpImg.naturalWidth, (pfpR * 2) / pfpImg.naturalHeight);
      const drawW = pfpImg.naturalWidth * scale;
      const drawH = pfpImg.naturalHeight * scale;
      ctx.drawImage(pfpImg, pfpCx - drawW / 2, pfpCy - drawH / 2, drawW, drawH);
    } else {
      ctx.fillStyle = "#a58bff";
      ctx.fillRect(pfpCx - pfpR, pfpCy - pfpR, pfpR * 2, pfpR * 2);
      ctx.fillStyle = "#111318";
      ctx.font = "800 104px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(wrappedData.userLogin.slice(0, 2).toUpperCase(), pfpCx, pfpCy + 4);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    }
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(pfpCx, pfpCy, pfpR, 0, Math.PI * 2);
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#b6ff43";
    ctx.stroke();
    ctx.restore();

    const totalPRs = wrappedData.prData.prsOpened + wrappedData.prData.prsMerged;
    const bestDayShort = wrappedData.streakStats.mostProductiveDay
      ? wrappedData.streakStats.mostProductiveDay.slice(0, 3).toUpperCase()
      : "—";

    const boxes = [
      {
        x: 86,
        y: 626,
        w: 430,
        h: 222,
        label: "TOTAL CONTRIBUTIONS",
        value: wrappedData.totalContributions.toLocaleString(),
        color: "#b6ff43",
      },
      {
        x: 540,
        y: 626,
        w: 454,
        h: 222,
        label: "LONGEST STREAK",
        value: `${wrappedData.streakStats.longestStreak} days`,
        color: "#a58bff",
      },
      {
        x: 86,
        y: 872,
        w: 282,
        h: 204,
        label: "STARS EARNED",
        value: wrappedData.totalStarsEarned.toLocaleString(),
        color: "#ff8a5b",
      },
      {
        x: 391,
        y: 872,
        w: 282,
        h: 204,
        label: "PULL REQUESTS",
        value: String(totalPRs),
        color: "#f5f7f2",
      },
      {
        x: 696,
        y: 872,
        w: 298,
        h: 204,
        label: "BEST DAY",
        value: bestDayShort,
        color: "#b6ff43",
      },
    ];

    boxes.forEach((box) => {
      ctx.fillStyle = "rgba(255,255,255,.045)";
      ctx.fillRect(box.x, box.y, box.w, box.h);
      ctx.strokeStyle = "rgba(255,255,255,.1)";
      ctx.strokeRect(box.x, box.y, box.w, box.h);
      ctx.fillStyle = "#89909d";
      ctx.font = "700 18px Arial, sans-serif";
      ctx.fillText(box.label, box.x + 28, box.y + 44);
      ctx.fillStyle = box.color;
      ctx.font = box.w < 300 ? "800 50px Arial, sans-serif" : "800 64px Arial, sans-serif";
      ctx.fillText(box.value, box.x + 28, box.y + 135);
    });

    ctx.fillStyle = "#89909d";
    ctx.font = "700 18px Arial, sans-serif";
    ctx.fillText("TOP LANGUAGES", 86, 1140);

    let languageX = 86;
    const maxLangX = octocatImgs.length > 0 ? 820 : 990;
    wrappedData.langMap.slice(0, 3).forEach((language, idx) => {
      ctx.font = "600 24px Arial, sans-serif";
      const label = `${language.lang} ${language.percent}%`;
      const itemWidth = Math.max(180, ctx.measureText(label).width + 58);
      if (languageX + itemWidth > maxLangX) return;

      const color = THEME_LANG_COLORS[idx % THEME_LANG_COLORS.length];
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(languageX + 8, 1192, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f5f7f2";
      ctx.fillText(label, languageX + 28, 1201);
      languageX += itemWidth;
    });

    // Scattered octocat stickers — each image from /public sits in its own spot on the card
    const octocatSpots = [
      { x: 128, y: 576, r: 24, rot: -10 },
      { x: 426, y: 590, r: 22, rot: 8 },
      { x: 756, y: 586, r: 22, rot: -5 },
      { x: 956, y: 584, r: 26, rot: 12 },
      { x: 140, y: 1240, r: 24, rot: -8 },
      { x: 380, y: 1244, r: 22, rot: 10 },
      { x: 770, y: 1135, r: 26, rot: 8 },
      { x: 945, y: 1190, r: 26, rot: -6 },
      { x: 660, y: 1248, r: 24, rot: 5 },
    ];
    if (octocatImgs.length > 0) {
      octocatImgs.forEach((img, i) => {
        const spot = octocatSpots[i % octocatSpots.length];
        const stickerSize = spot.r * 3.2;
        const sticker = stripWhiteBackground(img);

        ctx.save();
        ctx.translate(spot.x, spot.y);
        ctx.rotate((spot.rot * Math.PI) / 180);

        const scale = Math.min(stickerSize / img.naturalWidth, stickerSize / img.naturalHeight);
        const drawW = img.naturalWidth * scale;
        const drawH = img.naturalHeight * scale;
        const sharpSticker = downscaleForCanvas(sticker, Math.round(drawW), Math.round(drawH));
        ctx.drawImage(sharpSticker, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      });
    }

    ctx.fillStyle = "#59606c";
    ctx.font = "600 19px Arial, sans-serif";
    ctx.fillText("Made with GitHub Wrapped", 86, 1300);
    ctx.textAlign = "right";
    ctx.fillText("Keep building what matters.", 994, 1300);

    const link = document.createElement("a");
    link.download = `${wrappedData.userLogin}-github-wrapped-${year}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setNotice("Your Wrapped card has been downloaded");
    window.setTimeout(() => setNotice(""), 2400);
  }, [wrappedData, year]);

  if (loading) {
    return <LoadingScreen messages={["Packing your Data", "Cooking your Data", "Unwrapping your Data"]} />;
  }

  if (errorMsg || !wrappedData) {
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
            <div className="status-kicker">UNWRAP FAILED</div>
            <p className="status-title">{errorMsg || "Could not load user data"}</p>
            <p className="status-sub">CHECK THE USERNAME AND TRY AGAIN</p>
            <Link className="status-action" href="/">
              TRY ANOTHER USERNAME <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const userLogin = wrappedData.userLogin;
  const userPfpUrl = wrappedData.userPfpUrl;
  const totalContributions = wrappedData.totalContributions;
  const top5Repos: topRepo[] = wrappedData.top5Repos2025;
  const prStats = wrappedData.prData;
  const totalStarsEarned = wrappedData.totalStarsEarned;
  const langMap: langStat[] = wrappedData.langMap;
  const streakStats = wrappedData.streakStats;
  const graphWeeks = wrappedData.contributionsGraph?.weeks ?? [];
  const initials = userLogin.slice(0, 2).toUpperCase();
  const totalPRs = prStats.prsOpened + prStats.prsMerged;
  const repoQuote = getRepoQuote(totalStarsEarned, totalPRs);

  const [dayLine1, dayLine2] = splitDayName(streakStats.mostProductiveDay);
  const activeSegments =
    streakStats.longestStreak > 0
      ? Math.min(14, Math.max(1, Math.round((streakStats.longestStreak / 30) * 14)))
      : 0;
  const streakMonth = streakStats.startDate
    ? new Date(streakStats.startDate).toLocaleString("en-US", { month: "long", timeZone: "UTC" })
    : null;

  return (
    <main id="top" className="story-main">
      <nav className="nav-shell">
        <Link className="brand" href="/" aria-label="GitHub Wrapped home">
          <span className="brand-mark">
            <GitHubMark size={19} />
          </span>
          <span>GITHUB / WRAPPED</span>
        </Link>
        <div className="nav-meta">
          <span style={{ display: "inline-flex", alignItems: "center", gap: "7px" }}>
            <GitBranchIcon size={12} /> {year} EDITION
          </span>
          <button className="nav-download" onClick={downloadCard}>
            <Download size={15} /> DOWNLOAD
          </button>
        </div>
      </nav>

      <div className="story-viewer" data-slide={slide}>
        <div className="story-backdrop" aria-hidden="true" />
        <div className="story-stage">
        <div className="story-progress" aria-hidden="true">
          {SLIDE_DURATIONS.map((duration, index) => (
            <span
              key={index}
              className={`story-progress-seg${index < slide ? " is-done" : ""}${index === slide ? " is-active" : ""}`}
            >
              {index === slide && <i style={{ animationDuration: `${duration}ms` }} />}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="story-nav story-nav-prev"
          onClick={() => setSlide((s) => Math.max(0, s - 1))}
          disabled={slide === 0}
          aria-label="Previous slide"
        >
          <span aria-hidden="true">&larr;</span>
        </button>
        <button
          type="button"
          className="story-nav story-nav-next"
          onClick={() => setSlide((s) => Math.min(LAST_SLIDE, s + 1))}
          disabled={slide === LAST_SLIDE}
          aria-label="Next slide"
        >
          <span aria-hidden="true">&rarr;</span>
        </button>

        <div className={`story-slide${slide === 0 ? " is-active" : ""}`}>
      <section className="story-section" data-reveal>
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              <GitCommitIcon size={13} /> 01 / THE OUTPUT
            </span>
            <h2>
              <span className="h-mask">
                <span>YOU SHOWED UP.</span>
              </span>
            </h2>
          </div>
          <div className="slide-octocats slide-octocats-story" aria-hidden="true">
            {SHOWED_UP_OCTOCATS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className="octocat-sticker"
                style={{
                  animationDelay: `${-i * 0.6}s`,
                  animationDuration: `${(3.2 + i * 0.5).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
          <div className="profile-pill">
            <span className="avatar">
              {userPfpUrl && !avatarFailed ? (
                <img
                  src={userPfpUrl}
                  alt={`@${userLogin}`}
                  onError={() => setAvatarFailed(true)}
                />
              ) : (
                initials
              )}
            </span>
            <span>
              <small>WRAPPED FOR</small>
              <strong>@{userLogin}</strong>
            </span>
          </div>
        </div>

        <div className="stats-grid">
          <article
            className="stat-card contribution-card"
            data-reveal
            role="button"
            tabIndex={0}
            aria-label="Reveal total contributions"
            onClick={(e) => replayReveal(e.currentTarget)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                replayReveal(e.currentTarget);
              }
            }}
          >
            <span className="card-label">
              <GitCommitIcon size={12} /> TOTAL CONTRIBUTIONS
            </span>
            <div className="big-number">{totalContributions.toLocaleString()}</div>
            <p>
              That&rsquo;s <strong>{(totalContributions / 365).toFixed(1)} contributions</strong> every single day.
            </p>
            <div className="mini-bars" aria-hidden="true">
              {miniBars.map((height, index) => (
                <span key={index} style={{ height: `${height}%`, animationDelay: `${index * 30}ms` }} />
              ))}
            </div>
            <span className="corner-index">01</span>
            <div className="card-wall" aria-hidden="true">
              {CARD_WALL_TILES.map((tile, i) => (
                <span key={i} style={{ "--tx": tile.tx, "--ty": tile.ty, "--rot": tile.rot, "--d": tile.d } as CSSProperties} />
              ))}
            </div>
          </article>

          <article
            className="stat-card streak-card"
            data-reveal
            role="button"
            tabIndex={0}
            aria-label="Reveal longest streak"
            onClick={(e) => replayReveal(e.currentTarget)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                replayReveal(e.currentTarget);
              }
            }}
          >
            <span className="card-label">
              <FlameIcon size={12} className="flame-animate" /> LONGEST STREAK
            </span>
            <div className="streak-lockup">
              <strong>{streakStats.longestStreak}</strong>
              <span>
                DAYS
                <br />
                IN A ROW
              </span>
            </div>
            <div className="streak-track">
              {Array.from({ length: 14 }).map((_, i) => (
                <span key={i} className={i < activeSegments ? "active" : ""} />
              ))}
            </div>
            <p>
              {streakMonth ? (
                <>
                  You were unstoppable in <strong>{streakMonth}.</strong>
                </>
              ) : (
                <>Every streak starts with one commit.</>
              )}
            </p>
            <span className="corner-index">02</span>
            <div className="card-wall" aria-hidden="true">
              {CARD_WALL_TILES.map((tile, i) => (
                <span key={i} style={{ "--tx": tile.tx, "--ty": tile.ty, "--rot": tile.rot, "--d": tile.d } as CSSProperties} />
              ))}
            </div>
          </article>

          <article
            className="stat-card day-card"
            data-reveal
            role="button"
            tabIndex={0}
            aria-label="Reveal most productive day"
            onClick={(e) => replayReveal(e.currentTarget)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                replayReveal(e.currentTarget);
              }
            }}
          >
            <span className="card-label">
              <CalendarIcon size={12} /> MOST PRODUCTIVE DAY
            </span>
            <div className={`day-name ${dayLine1.length >= 6 ? "day-name-long" : ""}`}>
              {dayLine1}
              {dayLine2 ? (
                <>
                  <br />
                  {dayLine2}
                </>
              ) : null}
            </div>
            <div className="day-footer">
              <strong>{productiveCount.toLocaleString()}</strong>
              <span>
                CONTRIBUTIONS
                <br />
                ON {streakStats.mostProductiveDay ? `${streakStats.mostProductiveDay.toUpperCase()}S` : "YOUR BEST DAY"}
              </span>
            </div>
            <span className="corner-index">03</span>
            <div className="card-wall" aria-hidden="true">
              {CARD_WALL_TILES.map((tile, i) => (
                <span key={i} style={{ "--tx": tile.tx, "--ty": tile.ty, "--rot": tile.rot, "--d": tile.d } as CSSProperties} />
              ))}
            </div>
          </article>
        </div>

        {graphWeeks.length > 0 && (
          <div className="tiles-panel" data-reveal>
            <div className="tiles-panel-header">
              <span className="tiles-panel-title">
                <CalendarIcon size={13} /> CONTRIBUTION TILES &middot; {year}
              </span>
              <span className="tiles-panel-status">
                {hoveredDay
                  ? `${hoveredDay.date} · ${hoveredDay.contributionCount} ${
                      hoveredDay.contributionCount === 1 ? "CONTRIBUTION" : "CONTRIBUTIONS"
                    }`
                  : `${activeDaysCount} ACTIVE DAYS THIS YEAR`}
              </span>
              <div className="tiles-legend" aria-hidden="true">
                <span>LESS</span>
                {TILE_PALETTE.map((bg) => (
                  <span key={bg} className="tiles-legend-swatch" style={{ backgroundColor: bg }} />
                ))}
                <span>MORE</span>
              </div>
            </div>
            <div className="tiles-scroll">
              <div className="tiles-grid" onMouseLeave={() => setHoveredDay(null)}>
                {graphWeeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="tiles-week">
                    {Array.from({ length: 7 }).map((_, dayIndex) => {
                      const day = week.contributionDays.find((d) => d.weekday === dayIndex);
                      const count = day?.contributionCount ?? 0;
                      return (
                        <div
                          key={dayIndex}
                          className="tiles-cell"
                          style={{
                            backgroundColor: getTileColor(count, maxDayCount),
                            animationDelay: `${Math.min(weekIndex * 10, 520)}ms`,
                          }}
                          title={day ? `${day.date}: ${day.contributionCount} contributions` : undefined}
                          onMouseEnter={() => {
                            if (day) setHoveredDay(day);
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
        </div>

        <div className={`story-slide${slide === 1 ? " is-active" : ""}`}>
      <section className="language-section" data-reveal>
        <div className="section-heading inverse">
          <div>
            <span className="section-kicker">
              <CodeSquareIcon size={13} /> 02 / YOUR TOOLKIT
            </span>
            <h2>
              <span className="h-mask">
                <span>LANGUAGES</span>
              </span>
              <span className="h-mask">
                <span style={{ animationDelay: "0.12s" }}>YOU SPOKE.</span>
              </span>
            </h2>
          </div>
          <p>
            Your code had a vocabulary.
            <br />
            These were your favorite words.
          </p>
          <div className="slide-octocats slide-octocats-languages" aria-hidden="true">
            {LANGUAGES_OCTOCATS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className="octocat-sticker"
                style={{
                  animationDelay: `${-i * 0.6}s`,
                  animationDuration: `${(3.2 + i * 0.5).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="language-layout" data-reveal>
          <div className="donut-wrap">
            <div className="donut" style={{ background: donutBackground }}>
              <div>
                <strong>{langMap.length}</strong>
                <span>LANGUAGES</span>
              </div>
            </div>
          </div>
          <div className="language-list">
            {langMap.length > 0 ? (
              langMap.map((language, index) => {
                const color = THEME_LANG_COLORS[index % THEME_LANG_COLORS.length];
                const rowDelay = ((langMap.length - 1 - index) * 0.32).toFixed(2);
                return (
                  <div
                    className={`language-row${index === 0 ? " is-champion" : ""}`}
                    key={language.lang}
                    style={{ "--row-delay": `${rowDelay}s` } as CSSProperties}
                  >
                    <span className="language-rank">0{index + 1}</span>
                    <span className="language-dot" style={{ background: color }} />
                    <strong>{language.lang}</strong>
                    <span className="language-line">
                      <i style={{ width: `${language.percent}%`, background: color }} />
                    </span>
                    <b>{language.percent}%</b>
                  </div>
                );
              })
            ) : (
              <div className="language-row">
                <span className="language-rank">00</span>
                <span className="language-dot" style={{ background: "#2e3945" }} />
                <strong>No public language data</strong>
                <span className="language-line">
                  <i style={{ width: "0%", background: "#2e3945" }} />
                </span>
                <b>0%</b>
              </div>
            )}
          </div>
        </div>
      </section>
        </div>

        <div className={`story-slide${slide === 2 ? " is-active" : ""}`}>
      <section className="repo-section" data-reveal>
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              <RepoIcon size={13} /> 03 / THE HITS
            </span>
            <h2>
              <span className="h-mask">
                <span>YOUR TOP REPOS.</span>
              </span>
            </h2>
          </div>
          <p>
            THE PROJECTS THAT
            <br />
            GOT PEOPLE TALKING.
          </p>
          <div className="slide-octocats slide-octocats-repos" aria-hidden="true">
            {REPOS_OCTOCATS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className="octocat-sticker"
                style={{
                  animationDelay: `${-i * 0.6}s`,
                  animationDuration: `${(3.2 + i * 0.5).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="repo-list" data-reveal>
          {top5Repos.length > 0 ? (
            top5Repos.map((repo, index) => (
              <a
                className={`repo-row${index === 0 ? " is-champion" : ""}`}
                style={{ "--row-delay": `${((top5Repos.length - 1 - index) * 0.28).toFixed(2)}s` } as CSSProperties}
                key={repo.name}
                href={`https://github.com/${userLogin}/${repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="repo-rank">0{index + 1}</span>
                <div className="repo-main">
                  <div className="repo-title-row">
                    <RepoIcon size={16} />
                    <h3>{repo.name}</h3>
                  </div>
                  <p>{repo.description || "No description provided."}</p>
                </div>
                <span className="repo-language">
                  <GitCommitIcon size={13} style={{ color: THEME_LANG_COLORS[index % THEME_LANG_COLORS.length] }} />
                  {repo.commits.toLocaleString()} commits
                </span>
                <span className="repo-stars">
                  <StarFillIcon size={12} /> {repo.stars.toLocaleString()}
                </span>
                <ArrowUpRight size={24} />
              </a>
            ))
          ) : (
            <div className="repo-row">
              <span className="repo-rank">00</span>
              <div className="repo-main">
                <div className="repo-title-row">
                  <RepoIcon size={16} />
                  <h3>No repositories found</h3>
                </div>
                <p>No public repositories with commits recorded this year.</p>
              </div>
              <span className="repo-language" />
              <span className="repo-stars" />
              <span />
            </div>
          )}
        </div>

        <div className="impact-grid" data-reveal>
          <div>
            <span>
              <StarFillIcon size={12} /> TOTAL STARS EARNED
            </span>
            <strong>
              <CountUp value={totalStarsEarned} active={impactActive} />
            </strong>
            <small>ACROSS ALL REPOSITORIES</small>
          </div>
          <div>
            <span>
              <GitPullRequestIcon size={12} /> PULL REQUESTS
            </span>
            <strong>
              <CountUp value={totalPRs} active={impactActive} duration={1600} />
            </strong>
            <small>OPENED + MERGED</small>
          </div>
          <blockquote>
            &ldquo;{repoQuote.main}
            <br />
            <em>{repoQuote.accent}</em>&rdquo;
          </blockquote>
        </div>
      </section>
        </div>

        <div className={`story-slide story-slide-share${slide === 3 ? " is-active" : ""}`}>
      <section className="share-section" data-reveal>
        <div className="share-noise" />
        <div className="share-octocats" aria-hidden="true">
          <div className="share-octocat-stickers">
            {SHARE_OCTOCATS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className="octocat-sticker"
                style={{
                  animationDelay: `${-i * 0.6}s`,
                  animationDuration: `${(3.2 + i * 0.5).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
          <div className="share-octocat">
            <img src={CENTER_OCTOCAT} alt="" />
          </div>
        </div>
        <span className="section-kicker">
          <GitBranchIcon size={13} /> 04 / THAT&rsquo;S A WRAP
        </span>
        <h2>
          <span className="h-mask">
            <span>YOUR YEAR.</span>
          </span>
          <span className="h-mask">
            <span className="accent" style={{ animationDelay: "0.14s" }}>
              ONE FRAME.
            </span>
          </span>
        </h2>
        <p>
          Built things. Broke things. Learned everything.
          <br />
          Now show the world what you shipped.
        </p>
        <button className="download-button" onClick={downloadCard}>
          <Download size={20} /> DOWNLOAD YOUR WRAPPED
        </button>
        <span className="download-detail">1080 &times; 1350 PNG &middot; READY TO SHARE</span>
        <div className="share-tags">
          <span>#GITHUBWRAPPED</span>
          <span>#{year}INC0DE</span>
          <span>#BUILDPUBLIC</span>
        </div>
      </section>

      <footer>
        <Link className="brand" href="/">
          <span className="brand-mark">
            <GitHubMark size={19} />
          </span>
          <span>GITHUB / WRAPPED</span>
        </Link>
        <span>UNOFFICIAL. BUILT FOR THE COMMUNITY.</span>
        <a href="#top">BACK TO TOP &uarr;</a>
      </footer>
        </div>
        </div>
      </div>

      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </main>
  );
}
