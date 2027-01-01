# Bangladesh Rickshaw Simulator — Chattogram

A free browser game about the life of a pedal-rickshaw driver in Chattogram, Bangladesh.
No install, no account — open `index.html` from a web server (or play the hosted build) and ride.

![New Market billboard](screenshots/new-market.png)

## What is in the game (V6)

- Open-world Chattogram with distinct areas: Agrabad, GEC Circle, New Market, Lalkhan Bazar, Patenga Road, Shah Amanat Bridge and more
- Story missions about a rickshaw driver's daily life: passengers, fare haggling, traffic quarrels, rain and Eid trips home
- Living city: NPCs with daily routines, moods and memory; police who warn, chase, radio and signal by hand
- Tong dokan breaks: the driver stops for tea, smokes, and recovers stamina
- Shuddho Bangla voice and text throughout, Bangla signboards and billboards
- Bangladeshi vehicles and street life: CNG, bus, gorur gari, ghorar gari, tea stalls and bazars
- Selfie camera, photo mode, day/night and weather, upgrades and a daily target
- Four graphics quality levels for phone and PC
- PWA: installable on phone home screen

![Patenga Road](screenshots/patenga.png)

## How it was made

Built with Claude (Opus) directing the code, in rounds of graphics and systems work:

![1st try, 2nd try, 3rd try](screenshots/graphics-journey.jpg)

1. **1st try** — first open-world build on real Agrabad map data
2. **2nd try** — full Claude Opus build with story, voice and billboards
3. **3rd try** — graphics demo pass: better light, skin, wet roads and depth
4. **V6** — realistic driver and people, NPC/police brains, tong dokan scene, shuddho Bangla voice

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
