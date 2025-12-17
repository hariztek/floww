# Spotify Coverflow

A stunning 3D coverflow interface for browsing your Spotify music library, inspired by classic Apple Cover Flow.

![Spotify Coverflow](https://via.placeholder.com/800x400/1a1a2e/e94560?text=Spotify+Coverflow)

## Features

- 🎵 **Spotify Integration** - Log in with your Spotify account
- 🎨 **3D Coverflow** - Beautiful album art visualization with 3D transforms
- 🔄 **Card Flip** - Click covers to reveal track details
- ⌨️ **Keyboard Navigation** - Use arrow keys to browse
- 🚀 **Fast & Smooth** - 60fps animations on modern browsers

## Getting Started

### Prerequisites

- Node.js 18+
- A Spotify Developer Account

### Spotify App Setup

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new application
3. Add `http://localhost:3000/api/auth/callback/spotify` as a Redirect URI
4. Copy your Client ID and Client Secret

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Add your Spotify credentials to .env.local
# SPOTIFY_CLIENT_ID=your_client_id
# SPOTIFY_CLIENT_SECRET=your_client_secret
# NEXTAUTH_URL=http://localhost:3000
# NEXTAUTH_SECRET=your_secret_key

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `SPOTIFY_CLIENT_ID` | Your Spotify app client ID |
| `SPOTIFY_CLIENT_SECRET` | Your Spotify app client secret |
| `NEXTAUTH_URL` | Your app URL (http://localhost:3000 for dev) |
| `NEXTAUTH_SECRET` | Random string for NextAuth encryption |

Generate a secret with: `openssl rand -base64 32`

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Auth**: NextAuth.js with Spotify Provider
- **API**: Spotify Web API
- **Styling**: CSS with 3D transforms

## Controls

- **← →** Arrow keys to navigate
- **Click** on center album to flip and see details
- **Click** "Open in Spotify" to play in Spotify

## License

MIT


