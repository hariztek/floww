"use client";

import { useState } from "react";
import Image from "next/image";
import { SpotifyTrack } from "@/types/spotify";
import { formatDuration, getHighestResolutionImage } from "@/lib/spotify";
import styles from "./FlipCard.module.css";

interface FlipCardProps {
  track: SpotifyTrack;
  isActive: boolean;
  onClick: () => void;
  onFlipChange?: (flipped: boolean) => void;
}

export default function FlipCard({ track, isActive, onClick, onFlipChange }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    if (isActive) {
      const newFlipped = !isFlipped;
      setIsFlipped(newFlipped);
      onFlipChange?.(newFlipped);
    } else {
      onClick();
    }
  };

  const albumArt = getHighestResolutionImage(track.album.images);
  const artistNames = track.artists.map((a) => a.name).join(", ");

  return (
    <div
      className={`${styles.card} ${isActive ? styles.active : ""} ${
        isFlipped && isActive ? styles.flipped : ""
      }`}
      onClick={handleClick}
    >
      <div className={styles.cardInner}>
        {/* Front - Album Art */}
        <div className={styles.cardFront}>
          <div className={styles.albumWrapper}>
            <Image
              src={albumArt}
              alt={`${track.album.name} cover`}
              fill
              sizes="300px"
              className={styles.albumImage}
              priority={isActive}
            />
            <div className={styles.reflection} />
          </div>
          {isActive && (
            <div className={styles.flipHint}>
              <span>Click to flip</span>
            </div>
          )}
        </div>

        {/* Back - Track Details */}
        <div className={styles.cardBack}>
          <div className={styles.trackDetails}>
            <div className={styles.miniArt}>
              <Image
                src={albumArt}
                alt={`${track.album.name} cover`}
                fill
                sizes="80px"
                className={styles.miniAlbumImage}
              />
            </div>
            <h2 className={styles.trackName}>{track.name}</h2>
            <p className={styles.artistName}>{artistNames}</p>
            <p className={styles.albumName}>{track.album.name}</p>
            <p className={styles.duration}>{formatDuration(track.duration_ms)}</p>
            
            <a
              href={track.external_urls.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.spotifyButton}
              onClick={(e) => e.stopPropagation()}
            >
              <svg viewBox="0 0 24 24" className={styles.spotifyIcon}>
                <path
                  fill="currentColor"
                  d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"
                />
              </svg>
              Open in Spotify
            </a>
            
            <button
              className={styles.backButton}
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
                onFlipChange?.(false);
              }}
            >
              ← Back to cover
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


