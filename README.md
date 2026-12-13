# Chinmayi D S — Speaker & Developer Relations Portfolio

Personal website showcasing speaking engagements, open-source contributions, workshops, and community work.

**Live site:** `https://<your-github-username>.github.io/<repo-name>/`

---

## Project structure

```
speaker-portfolio/
├── index.html              # All page sections
├── css/style.css           # Design system: typography, layout, animations
├── js/main.js              # Navigation, scroll effects, dynamic rendering
├── data/
│   └── talks.js            # ← Edit this file to update ALL content
├── assets/                 # Place all images and videos here
│   ├── hero-banner.jpg     # Wide stage/event banner photo (≥1600px wide)
│   ├── reel-poster.jpg     # Thumbnail shown before the speaker reel plays
│   ├── speaker-reel.mp4    # Speaker reel video (or use YouTube instead)
│   ├── talk-gdg-cloud-bengaluru.jpg
│   ├── talk-cloud-community-days-pune.jpg
│   ├── talk-drupal-mumbai-meetup.jpg
│   ├── talk-devcon-8.jpg
│   ├── talk-girls-leading-tech.jpg
│   ├── thumb-20SraqgHPo4.jpg   # Thumbnail for featured video 1
│   ├── thumb-fLUorIh9iP8.jpg   # Thumbnail for featured video 2
│   ├── thumb-QlycAQiW1ms.jpg   # Thumbnail for featured video 3
│   └── thumb-LqUsr8zHFso.jpg   # Thumbnail for featured video 4
├── .nojekyll               # Tells GitHub Pages not to run Jekyll
└── _config.yml             # Optional: custom domain config
```

---

## Deploying to GitHub Pages

1. Create a new **public** GitHub repository.
2. Push the contents of `speaker-portfolio/` to the **root** of that repository.
3. Go to **Settings → Pages → Source → Deploy from a branch**.
4. Select branch `main`, folder `/ (root)`, click **Save**.
5. GitHub publishes at `https://<username>.github.io/<repo-name>/` within ~1 minute.

### Custom domain

Create a file named `CNAME` in the repository root containing only your domain:

```
chinmayi.dev
```

Then add your domain under **Settings → Pages → Custom domain** and enable HTTPS.

---

## Adding content — all via `data/talks.js`

### 1. Link to your development portfolio

```js
SITE_CONFIG.devPortfolioUrl = "https://your-dev-portfolio.com";
```

The "Development Portfolio ↗" link in the navigation will point there automatically.

---

### 2. Hero banner (stage photo)

Place a wide photo at `assets/hero-banner.jpg` (landscape, ≥1600 × 600px).

```js
SITE_CONFIG.heroBanner = {
  src: "assets/hero-banner.jpg",
  alt: "Chinmayi D S speaking on stage",
};
```

Set `src: null` to show the illustrated placeholder instead — the site still looks complete.

---

### 3. Speaker reel

**Option A — local MP4:**

```js
SITE_CONFIG.speakerReel = {
  enabled: true,
  type: "local",
  src: "assets/speaker-reel.mp4",
  poster: "assets/reel-poster.jpg", // shown before play; null is fine
};
```

**Option B — YouTube video:**

```js
SITE_CONFIG.speakerReel = {
  enabled: true,
  type: "youtube",
  youtubeId: "VIDEO_ID_HERE",
  poster: null,
};
```

**Hide the reel** (site still looks polished):

```js
SITE_CONFIG.speakerReel = { enabled: false };
```

The reel does **not** autoplay. Sound only starts on user click.

---

### 4. Speaking engagement photos

Each talk card has a dedicated image slot. Place the photo in `assets/` and
set the `photo` field for that talk. The recommended aspect ratio is 3:2 (e.g. 800 × 533px).

```js
{
  id: "gdg-cloud-bengaluru",
  event: "DevFest GDG Cloud Bengaluru",
  photo: "assets/talk-gdg-cloud-bengaluru.jpg",
  // ... other fields
}
```

The card shows an illustrated placeholder until you add a photo — the layout
looks consistent across all cards at all times.

**Talk photo naming convention** (matches the placeholder hints in each card):
| Event | Suggested filename |
|---|---|
| DevFest GDG Cloud Bengaluru | `assets/talk-gdg-cloud-bengaluru.jpg` |
| Cloud Community Days Pune | `assets/talk-cloud-community-days-pune.jpg` |
| Drupal Mumbai Meetup | `assets/talk-drupal-mumbai-meetup.jpg` |
| DevCon 8 | `assets/talk-devcon-8.jpg` |
| Girls Leading Tech | `assets/talk-girls-leading-tech.jpg` |

---

### 5. Featured video metadata

Add titles, event names, and descriptions for the four embedded YouTube videos:

```js
{
  youtubeId: "20SraqgHPo4",
  title:       "Your Talk Title",
  event:       "Event Name",
  date:        "Month Year",
  description: "One or two sentences about what the talk covers.",
  thumbnail:   "assets/thumb-20SraqgHPo4.jpg",  // optional custom thumbnail
}
```

---

### 6. Add a new talk

Copy any block from the `TALKS` array and fill in what you have:

```js
{
  id: "my-new-talk",           // unique slug, no spaces
  title: "Talk Title",
  event: "Conference Name",
  date: "October 2025",
  location: "City, Country",
  description: "One paragraph about what the talk covers.",
  tags: ["Cloud", "Open Source"],
  youtubeId: "VIDEO_ID",       // just the ID, not the full URL
  slidesUrl: "https://speakerdeck.com/...",
  photo: "assets/talk-my-new-talk.jpg",
  featured: true,
}
```

---

### 7. Add a project

```js
{
  id: "project-slug",
  title: "Project Name",
  description: "What it does and what you built.",
  url: "https://github.com/...",
  tags: ["Go", "Hyperledger"],
}
```

---

## Tech stack

- Plain HTML5, CSS3 (custom properties, `clamp()`, Grid, Flexbox), and vanilla JavaScript.
- No build step, no bundler, no framework — open `index.html` in a browser and it works.
- Fonts from Google Fonts: DM Serif Display · Inter · JetBrains Mono.
- Scroll animations via `IntersectionObserver` with `prefers-reduced-motion` support.
