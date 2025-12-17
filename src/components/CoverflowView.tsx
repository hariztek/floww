"use client";

import { useState, useEffect } from "react";
import { SpotifyTrack } from "@/types/spotify";
import Coverflow from "./Coverflow";
import Header from "./Header";
import styles from "./CoverflowView.module.css";

export default function CoverflowView() {
  const [tracks, setTracks] = useState<SpotifyTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<"top" | "recent">("top");

  useEffect(() => {
    async function fetchTracks() {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(`/api/tracks?source=${source}`);
        
        if (!response.ok) {
          throw new Error("Failed to fetch tracks");
        }
        
        const data = await response.json();
        setTracks(data.tracks);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchTracks();
  }, [source]);

  const handleSourceChange = (newSource: "top" | "recent") => {
    setSource(newSource);
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Loading your music...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <h2>Oops!</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className={styles.retryButton}>
          Try again
        </button>
      </div>
    );
  }

  if (tracks.length === 0) {
    return (
      <div className={styles.empty}>
        <h2>No tracks found</h2>
        <p>
          {source === "top"
            ? "Listen to more music on Spotify to see your top tracks!"
            : "Play some songs on Spotify to see them here!"}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header source={source} onSourceChange={handleSourceChange} />
      <main className={styles.main}>
        <Coverflow tracks={tracks} />
      </main>
    </div>
  );
}


