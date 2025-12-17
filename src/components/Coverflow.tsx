"use client";

import { useState, useEffect, useCallback } from "react";
import { SpotifyTrack } from "@/types/spotify";
import FlipCard from "./FlipCard";
import styles from "./Coverflow.module.css";

interface CoverflowProps {
  tracks: SpotifyTrack[];
}

export default function Coverflow({ tracks }: CoverflowProps) {
  const [activeIndex, setActiveIndex] = useState(Math.floor(tracks.length / 2));
  const [isActiveFlipped, setIsActiveFlipped] = useState(false);

  const navigate = useCallback(
    (direction: "left" | "right") => {
      setIsActiveFlipped(false);
      setActiveIndex((prev) => {
        if (direction === "left") {
          return Math.max(0, prev - 1);
        } else {
          return Math.min(tracks.length - 1, prev + 1);
        }
      });
    },
    [tracks.length]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigate("left");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        navigate("right");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  const getCardStyle = (index: number) => {
    const offset = index - activeIndex;
    const absOffset = Math.abs(offset);
    const isActive = offset === 0;
    
    // When active card is flipped, push adjacent cards further away
    const spreadMultiplier = isActiveFlipped && !isActive ? 1.4 : 1;
    
    // Base values
    const translateX = offset * 220 * spreadMultiplier;
    const translateZ = -absOffset * 150;
    const rotateY = offset > 0 ? -45 : offset < 0 ? 45 : 0;
    const scale = isActive ? 1 : 0.75 - absOffset * 0.05;
    
    // Dim adjacent cards more when active card is flipped
    let opacity = isActive ? 1 : Math.max(0.3, 1 - absOffset * 0.2);
    if (isActiveFlipped && !isActive) {
      opacity = Math.max(0.15, opacity * 0.4);
    }
    
    const zIndex = isActive ? 100 : 100 - absOffset;

    return {
      transform: `
        translateX(${translateX}px) 
        translateZ(${translateZ}px) 
        rotateY(${rotateY}deg) 
        scale(${Math.max(0.5, scale)})
      `,
      zIndex,
      opacity: Math.max(0, opacity),
    };
  };

  return (
    <div className={styles.container}>
      {/* Navigation arrows */}
      <button
        className={`${styles.navButton} ${styles.navLeft}`}
        onClick={() => navigate("left")}
        disabled={activeIndex === 0}
        aria-label="Previous album"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        className={`${styles.navButton} ${styles.navRight}`}
        onClick={() => navigate("right")}
        disabled={activeIndex === tracks.length - 1}
        aria-label="Next album"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Coverflow stage */}
      <div className={styles.stage}>
        <div className={styles.coverflow}>
          {tracks.map((track, index) => {
            const style = getCardStyle(index);
            const isVisible = Math.abs(index - activeIndex) <= 4;
            
            if (!isVisible) return null;

            return (
              <div
                key={track.id}
                className={styles.cardWrapper}
                style={style}
              >
                <FlipCard
                  track={track}
                  isActive={index === activeIndex}
                  onClick={() => {
                    setActiveIndex(index);
                    setIsActiveFlipped(false);
                  }}
                  onFlipChange={index === activeIndex ? setIsActiveFlipped : undefined}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Track indicator */}
      <div className={styles.indicator}>
        <span className={styles.currentTrack}>
          {tracks[activeIndex]?.name}
        </span>
        <span className={styles.currentArtist}>
          {tracks[activeIndex]?.artists.map((a) => a.name).join(", ")}
        </span>
      </div>

      {/* Dot navigation */}
      <div className={styles.dots}>
        {tracks.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to track ${index + 1}`}
          />
        ))}
      </div>

      {/* Keyboard hint */}
      <div className={styles.keyboardHint}>
        <span className={styles.key}>←</span>
        <span className={styles.key}>→</span>
        <span>Navigate</span>
      </div>
    </div>
  );
}


