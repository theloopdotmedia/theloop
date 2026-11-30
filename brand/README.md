# Loop brand kit

Ready-to-upload assets for brand system v2.2. They are rendered from the same
logo geometry as the website (`lib/brand.ts`), with Geist type.

| Folder        | What's inside                                                              |
| ------------- | -------------------------------------------------------------------------- |
| `logos/`      | Wordmark and mark as transparent PNGs, plus SVG wordmarks and the app icon |
| `profile/`    | 1080×1080 profile pictures (Ink, Signal, Paper), safe to crop to a circle  |
| `banners/`    | X 1500×500, LinkedIn 1584×396, YouTube 2560×1440, Facebook 1640×624        |
| `posts/`      | Three-post 1080×1350 launch carousel                                       |
| `stories/`    | 1080×1920 stories for Instagram and WhatsApp status                        |
| `highlights/` | 1080×1920 Instagram highlight covers                                       |

## Where each file goes

| Channel             | Profile           | Cover / header                 | Posts                 |
| ------------------- | ----------------- | ------------------------------ | --------------------- |
| WhatsApp            | `profile-ink.png` | — (post stories as status)     | `story-*.png`         |
| Instagram / Threads | `profile-ink.png` | Highlights: `highlight-*.png`  | `post-1…3`, `story-*` |
| X                   | `profile-ink.png` | `x-header-1500x500.png`        | `post-*.png`          |
| LinkedIn            | `profile-ink.png` | `linkedin-cover-1584x396.png`  | `post-*.png`          |
| YouTube             | `profile-ink.png` | `youtube-banner-2560x1440.png` | —                     |
| Facebook            | `profile-ink.png` | `facebook-cover-1640x624.png`  | `post-*.png`          |

Use the same profile picture on every channel. Ink is the default.
