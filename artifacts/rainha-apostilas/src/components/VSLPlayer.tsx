import { useState, useCallback } from "react";
import thumbnailImg from "@assets/eb1857e5-55f5-469b-bd12-d0059660a1fd_1780525937547.jpg";

const YOUTUBE_VIDEO_ID = "H6mNEYqGeqM";

export default function VSLPlayer() {
  const [playing, setPlaying] = useState(false);

  const handlePlay = useCallback(() => {
    setPlaying(true);
  }, []);

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(255,46,136,0.25)] border border-white/10"
      style={{ aspectRatio: "16/9" }}
    >
      {!playing ? (
        <button
          onClick={handlePlay}
          className="relative w-full h-full block group focus:outline-none"
          aria-label="Assistir vídeo"
        >
          <img
            src={thumbnailImg}
            alt="Apostilas Premium"
            fetchPriority="high"
            draggable={false}
            className="w-full h-full object-cover select-none"
          />

          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{ width: "clamp(64px, 14%, 110px)", height: "clamp(64px, 14%, 110px)" }}
            >
              <div className="absolute inset-0 rounded-full bg-white/90 shadow-[0_8px_40px_rgba(0,0,0,0.45)] group-hover:bg-white transition-colors duration-200" />

              <div
                className="absolute inset-0 rounded-full animate-ping bg-white/30"
                style={{ animationDuration: "2s" }}
              />

              <svg
                className="relative z-10"
                style={{
                  width: "clamp(22px, 4.5%, 38px)",
                  height: "clamp(22px, 4.5%, 38px)",
                  marginLeft: "clamp(4px, 0.8%, 7px)",
                }}
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M6 4.5L20 12L6 19.5V4.5Z"
                  fill="#1a0011"
                />
              </svg>
            </div>
          </div>
        </button>
      ) : (
        <iframe
          src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title="Apostilas Premium — Vídeo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
          style={{ border: "none" }}
        />
      )}
    </div>
  );
}
