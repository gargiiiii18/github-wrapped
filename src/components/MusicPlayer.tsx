"use client";

import { useEffect, useRef, useState } from "react";

const MUSIC_SRC = "/music/github-wrapped-theme.mp3";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.45;
    }
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={MUSIC_SRC} loop preload="none" />
      <button
        type="button"
        className={`music-toggle${playing ? " is-playing" : ""}`}
        onClick={toggleMusic}
        aria-pressed={playing}
        aria-label={playing ? "Pause background music" : "Play background music"}
      >
        <span className="music-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{playing ? "MUSIC ON" : "MUSIC OFF"}</span>
      </button>
    </>
  );
}
