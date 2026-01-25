# Illumunate

A Christmas festival celebration for µLearn featuring zone-wise events, leaderboards, and interactive experiences.

## Features

- 🎄 **Zone-wise Events**: Organized events across North, Central, and South zones
- 🏆 **Leaderboard**: Real-time leaderboard tracking for participants
- 🎭 **Mascots**: Zone-specific mascot characters
- 📱 **Responsive Design**: Works seamlessly on all devices
- 🎨 **Interactive UI**: Smooth animations and transitions using Framer Motion
- 🔗 **Event Redirects**: Quick access to event links via shortnames
- 📊 **Analytics**: Vercel Analytics integration

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/gtech-mulearn/Illumunate.git
cd Illumunate
```

### 2. Install Dependencies

```bash
bun install
```

## Running the Project

### Development Mode

Start the development server:

```bash
bun dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```bash
Illumunate/
├── src/
│   ├── app/                          # Next.js app directory
│   │   ├── (home)/
│   │   │   ├── page.tsx             # Home page
│   │   │   └── _components/         # Home page components
│   │   ├── events/
│   │   │   ├── page.tsx             # Events listing page
│   │   │   └── _components/         # Event components
│   │   ├── leaderboard/
│   │   │   └── page.tsx             # Leaderboard page
│   │   ├── zones/
│   │   │   └── page.tsx             # Zones page
│   │   ├── layout.tsx               # Root layout
│   │   ├── not-found.tsx            # 404 page
│   │   └── globals.css              # Global styles
│   ├── components/
│   │   ├── Navbar.tsx               # Navigation bar
│   │   ├── Footer.tsx               # Footer component
│   │   ├── Loader.tsx               # Loading component
│   │   ├── Framer.tsx               # Framer Motion wrapper
│   │   ├── NotFound.tsx             # Not found component
│   │   ├── fonts/                   # Custom fonts
│   │   └── ui/                      # Reusable UI components
│   │       ├── button.tsx
│   │       ├── badge.tsx
│   │       ├── dialog.tsx
│   │       ├── background.tsx
│   ├── data/
│   │   ├── common.ts                # Common data
│   │   ├── leaderboard.ts           # Leaderboard data
│   │   ├── redirects.ts             # Event redirects
│   │   ├── zones.ts                 # Zone configuration
│   │   └── 2025/
│   │       └── events/              # Event data for 2025
│   │           ├── north.ts
│   │           ├── central.ts
│   │           └── south.ts
│   ├── hooks/
│   │   └── useMobile.ts             # Mobile responsiveness hook
│   ├── lib/
│   │   ├── utils.ts                 # Utility functions
│   └── proxy.ts
├── public/                           # Static assets
│   └── 2025/
│       ├── events/                  # Event posters
│       │   ├── north/
│       │   ├── central/
│       │   └── south/
│       └── mascots/                 # Mascot images
├── package.json                     # Project dependencies
├── tsconfig.json                    # TypeScript configuration
├── next.config.ts                   # Next.js configuration
├── postcss.config.mjs               # PostCSS configuration
├── biome.json                       # Code formatting rules
├── components.json                  # Component configuration
└── README.md                        # This file
```

### Zone Configuration

Zone styles and metadata are configured in [src/data/zones.ts](src/data/zones.ts)

### Event Data

Event data for each zone is stored in separate year directories:

- `src/data/{year}/events/{zone}/`

Event poster assets are located in:

- `public/{year}/events/{zone}/`

For templates, copy the 2025 folder and adjust the routes accordingly.

### Redirects

Event shortname redirects are configured in [src/data/redirects.ts](src/data/redirects.ts)

**Built with ❄️ by the µLearn community**
