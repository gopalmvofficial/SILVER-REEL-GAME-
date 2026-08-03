# Silver Reel — Studio Tycoon

A browser-based movie studio tycoon game built with React + Vite.

## Run it

```
npm install
npm run dev
```

Then open the printed local URL in your browser.

## What's in the game

- **Login** — enter a studio-chief name; progress autosaves to your browser's local storage under that name.
- **Develop** — greenlight movies: pick genre, plot/screenplay, shoot location (across 6 cities), screenwriter,
  director, up to 3 actors, music director, and a budget tier (Indie / Studio / Blockbuster).
- **Slate & Release** — track shoots and post-production, then release finished pictures: choose
  Theatrical / OTT / Hybrid distribution, a marketing campaign tier, and up to 2 brand placement deals
  for extra funding. Ratings (critic + audience) drive box office.
- **Box office & library** — released movies earn for 5 weeks with realistic decay, then move to your
  **library**, earning ongoing residual income from TV re-telecast/syndication rights.
- **Theatres** — buy a cinema in each of the 6 cities for a bigger theatrical revenue cut plus passive
  rental income.
- **Media Co.** — found your own OTT streaming platform, launch up to 3 TV syndication channels, and
  start an in-house marketing agency.
- **Real Estate** — buy apartments, mansions and land per city; pledge property as loan collateral.
- **Bank** — borrow against your reputation and collateral, with ongoing interest.
- **Exchange** — buy/sell shares in rival studios, channels, the OTT platform and a marketing corp;
  cross the majority threshold to acquire a rival outright. Take your own studio public via IPO once
  you're big enough, and split your shares 2-for-1.
- **Underworld** — ticket black-marketing, shell companies, and censor bribery for fast dirty cash;
  launder it through fronts or move it into offshore accounts (with fees and heat trade-offs).
- **Executives** — hire department heads (Production, Marketing, Distribution, Finance, Casting) for
  ongoing salary in exchange for cheaper shoots, campaigns, casting, and financing.
- **Trade News & Studio Log** — a running feed of box office news, rival studio moves, and cast/crew
  publicity.

## Fonts

Playfair Display + Cormorant Garamond for the cinematic headline/serif feel, Inter for UI text, and
IBM Plex Mono for numbers — loaded from Google Fonts in `index.html`.
