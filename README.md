
# 🎁 GitHub Wrapped

> Your GitHub year, but make it aesthetic.

New Year's round the corner but this is still the phase where people lovee to ruminate, I mean reflect on the spent year. So as you are unwrapping other stuff, unwrap your GitHUb 2025 as well!
**GitHub Wrapped** is a web app that transforms your GitHub activity into a clean, shareable, story-style summary. Inspired by Spotify Wrapped and Instagram stories, it visualizes your contributions, streaks, repositories, languages, and more in a way that’s actually fun to look at.

Built for developers who want stats *and* vibes.

---

## 👇 Live Site:
🔗 https://github-wrapped-rho.vercel.app/

## ✨ Features

### 📊 Contribution Insights

* **Total contributions** for the year
* **Contribution graph visualization**
* **Longest contribution streak**

  * Includes start and end dates
* **Most productive day**

### 🧠 Repository Analytics

* **Top 5 most active repositories (2025)**

  * Ranked by number of commits
* **Total stars earned** across repositories
* Repository details:

  * Name
  * Commit count
  * Stars
  * Description

### 🗂️ Language Breakdown

* **Top 5 programming languages**
* Percentage-based distribution
* Excludes noise like Jupyter Notebook files
* Calculated from actual byte usage across repos

### 🎠 Story-style Experience

* Instagram-like **story layout**
* Carousel-based navigation
* Designed in **9:16 story dimensions**

### 📥 Download & Share

* Download your GitHub Wrapped as:

  * **PNG**
  * **JPG**
* Optimized for Instagram stories and social sharing
* Download happens without breaking page layout

### 🔐 Secure & Reliable

* Uses GitHub Personal Access Token
* No data is stored
* Everything is fetched live and processed on the server

---

## 🛠️ Tech Stack

### Frontend

* **Next.js (App Router)**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Carousel-based UI**
* **html-to-image** for image generation

### Backend

* **Next.js API Routes**
* **GitHub REST API**
* Server-side data aggregation & processing

### Utilities & Logic

* Custom streak calculation logic
* Commit count extraction via GitHub Link headers
* Language percentage normalization
* Rate-limit-safe request handling

---

## 🧩 How It Works

1. User enters their GitHub username
2. Server fetches:

   * Repositories
   * Commits (filtered to 2025)
   * Stars
   * Languages
   * Contribution graph
3. Data is processed to compute:

   * Streaks
   * Top repos
   * Language distribution
4. Results are rendered as story slides
5. User downloads their GitHub Wrapped as an image

---

## 📸 Preview

<p align="center">
  <img 
    src="./public/img/github-wrapped.png"
    alt="GitHub Wrapped Story Preview"
    width="320"
    height="560"
  />
</p>

---

## ⚠️ Limitations

* GitHub API rate limits apply
* Extremely large repositories may take longer to process
* Only public repositories are included
* Best results with an authenticated token

---

## 🚀 Future Improvements

* Year selection
* Dark/light theme toggle
* Animated story exports
* Direct Instagram share support
* Contribution comparison across years

---

## 💙 Why This Exists

Developers track everything except their own progress.

GitHub Wrapped exists to remind you:
You built things.
You showed up.
And it’s worth celebrating.
