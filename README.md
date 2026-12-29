# Bangladesh Rickshaw Simulator — Chattogram

A free browser game about the life of a pedal-rickshaw driver in Chattogram, Bangladesh.
No install, no account — open `index.html` from a web server (or play the hosted build) and ride.

![New Market billboard](screenshots/new-market.png)

## What is in the game

- Open-world Chattogram streets: Agrabad, GEC Circle, New Market, Lalkhan Bazar, Patenga Road, Shah Amanat Bridge and more
- Story missions about a rickshaw driver's daily life: passengers, fare haggling, tea breaks, traffic quarrels, police, rain and Eid trips home
- Bangla and Chatgaiya voice lines, Bangla signboards and billboards
- Bangladeshi vehicles and street life: CNG, bus, gorur gari, ghorar gari, tea stalls and bazars
- Selfie camera, photo mode, day/night and weather
- PWA: installable on phone home screen, auto graphics quality for mobile

![Patenga Road](screenshots/patenga.png)

## How it was made

Built with Claude (Opus) directing the code, in three rounds of graphics work:

![1st try, 2nd try, 3rd try](screenshots/graphics-journey.jpg)

1. **1st try** — first open-world build on real Agrabad map data
2. **2nd try** — full Claude Opus build with story, voice and billboards
3. **3rd try** — graphics demo pass: better light, skin, wet roads and depth

## Run it yourself

Serve this folder with any static server, for example:

```bash
npx serve .
```

Then open the printed address. A plain `file://` open may block the data files,
so a local server (or GitHub Pages / Netlify) is recommended.

## Tech

Single-page Three.js game. Game data ships as compressed `.bin` packs in `data/`,
loaded and streamed by `index.html`. `sw.js` + `manifest.webmanifest` make it an
installable PWA.

## License

MIT — see [LICENSE](LICENSE). Made in Bangladesh 🇧🇩
