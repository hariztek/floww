import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { fetchTopTracks, fetchRecentlyPlayed } from "@/lib/spotify";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const source = searchParams.get("source") || "top";

  try {
    let tracks;
    
    if (source === "recent") {
      tracks = await fetchRecentlyPlayed(session.accessToken, 20);
    } else {
      tracks = await fetchTopTracks(session.accessToken, 20);
    }

    return NextResponse.json({ tracks });
  } catch (error) {
    console.error("Error fetching tracks:", error);
    return NextResponse.json(
      { error: "Failed to fetch tracks" },
      { status: 500 }
    );
  }
}


