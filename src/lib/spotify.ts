import { SpotifyTrack, TopTracksResponse, RecentlyPlayedResponse } from "@/types/spotify";

const SPOTIFY_API_BASE = "https://api.spotify.com/v1";

export async function fetchTopTracks(accessToken: string, limit = 20): Promise<SpotifyTrack[]> {
  const response = await fetch(
    `${SPOTIFY_API_BASE}/me/top/tracks?limit=${limit}&time_range=medium_term`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch top tracks: ${response.status}`);
  }

  const data: TopTracksResponse = await response.json();
  return data.items;
}

export async function fetchRecentlyPlayed(accessToken: string, limit = 20): Promise<SpotifyTrack[]> {
  const response = await fetch(
    `${SPOTIFY_API_BASE}/me/player/recently-played?limit=${limit}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch recently played: ${response.status}`);
  }

  const data: RecentlyPlayedResponse = await response.json();
  
  // Remove duplicates based on track ID
  const uniqueTracks = new Map<string, SpotifyTrack>();
  data.items.forEach((item) => {
    if (!uniqueTracks.has(item.track.id)) {
      uniqueTracks.set(item.track.id, item.track);
    }
  });
  
  return Array.from(uniqueTracks.values());
}

export function formatDuration(ms: number): string {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function getHighestResolutionImage(images: { url: string; height: number; width: number }[]): string {
  if (!images || images.length === 0) {
    return "/placeholder-album.svg";
  }
  // Sort by width descending and return the largest
  const sorted = [...images].sort((a, b) => b.width - a.width);
  return sorted[0].url;
}

