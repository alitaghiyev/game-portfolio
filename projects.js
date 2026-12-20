// Portfolio data. To add a project, add an object here; main.js renders it.
// media.type: "video" (local mp4), "image" (local image), "youtube" (video id), or "none".
// Order matters: Reels shows the projects in this order. On the page, landscape games (portrait: false) go to the big
// tiles on top and the rest to the portrait grid below, each in this order.
// tags: "mobile", "ai", "tools", "web" (kept as data; the filter bar was removed).
// reel (optional): portrait media for the Reels view. { type: "video", src, poster } or { type: "images", srcs: [...] }.
//   Without it, Reels falls back to media (cropped to fill the screen).

// short / yearShort (optional): compact text for grid tiles; the full tagline and year stay for Reels.
// media.type "clip": local video shown as a poster first, played on click. portrait: true for 9:16 clips.
// shots (optional): screenshot paths shown as slides in the tile.
const shots = (slug, n) => Array.from({ length: n }, (_, i) => `assets/${slug}/shot${i + 1}.webp`);

// Master switch for sound. false: every clip stays silent on the page and in Reels, and the sound buttons are hidden.
window.SOUND = false;

window.PROJECTS = [
  {
    id: "taptapdash",
    title: "Tap & Dash",
    year: "2026",
    short: "One-button tower descent: tap to jump, tap again to dash down through 30 worlds and 6 bosses.",
    tagline: "One-button tower descent game. Tap to jump, tap again to dash down, and keep falling through 30 worlds, 23 kinds of enemies and 6 bosses.",
    tags: ["mobile", "ai", "tools", "web"],
    media: { type: "clip", src: "assets/taptapdash/kit/trailer_en.mp4", poster: "assets/taptapdash/kit/cover.webp", portrait: true },
    shots: ["assets/taptapdash/kit/shot_worlds.webp", "assets/taptapdash/kit/shot_powers.webp", "assets/taptapdash/kit/shot_creatures.webp",
            "assets/taptapdash/kit/shot_bosses.webp", "assets/taptapdash/kit/shot_mechanics.webp", "assets/taptapdash/kit/worlds_poster.webp"],
    stack: ["Unity 6", "C#", "URP", "Python + Skia", "Poki SDK", "Google Play Games", "Unity IAP", "Unity MCP"],
    facts: [
      "Web (Poki) and Android (Play Games, IAP); Turkish and English"
    ],
    links: []
  },
  {
    id: "sidewreck",
    title: "SIDEWRECK",
    year: "2026",
    tagline: "Side-view 1v1 car brawler in a night-time scrapyard. Build your car, bolt on spikes, sponges and rockets, and hit the other car's roof.",
    short: "1v1 car brawler in a scrapyard: build your car, hit the other car's roof.",
    tags: ["mobile", "ai"],
    media: { type: "clip", src: "assets/sidewreck/gameplay.mp4", poster: "assets/sidewreck/cover.webp", portrait: false },
    shots: shots("sidewreck", 6),
    stack: ["Unity 6", "C#", "Photon Fusion 2", "Blender scripts", "skia-python"],
    facts: [
      "Online play: host-authoritative damage, client-side prediction, about 9 kB/s of traffic",
      "Prediction error measured on simulated 50-150 ms links with packet loss",
      "3 cars, 3 arenas, 10 parts, bots and a training mode; 73 tests"
    ],
    links: []
  },
  {
    id: "leafy-streets",
    title: "Leafy Streets",
    year: "2026",
    tagline: "Idle sweeping game for the web. Autumn has buried a toy-coloured city: drag to pull the leaves into your bin, sell full bins, buy upgrades and robot helpers, and clear one district after another.",
    short: "Idle sweeping game: clear a whole city of leaves, district by district.",
    tags: ["mobile", "web", "tools"],
    media: { type: "clip", src: "assets/leafy-streets/gameplay.mp4", poster: "assets/leafy-streets/cover.webp", portrait: false },
    shots: shots("leafy-streets", 7),
    stack: ["Unity 6", "C#", "WebGL", "URP", "Poki SDK"],
    facts: [
      "Up to about 700,000 leaves in the city, drawn as chunk meshes because WebGL has no compute buffers",
      "Start view on a Redmi Note 7 went from 5 to 45 FPS: dynamic resolution, a lighter city shader, no per-leaf instancing",
      "Day and night cycle, 12 languages, missions, a leaf album; a build of about 13 MB"
    ],
    links: []
  },
  {
    id: "hex-strategy",
    title: "Hex Strategy",
    year: "2026",
    tagline: "Turn-based fantasy strategy on a hex map. Explore with your hero, take mines, grow your town, then fight tactical battles and sieges with five factions.",
    short: "Turn-based fantasy strategy: explore, build towns, fight hex battles.",
    tags: ["ai", "tools"],
    media: { type: "clip", src: "assets/hex-strategy/gameplay.mp4", poster: "assets/hex-strategy/cover.webp", portrait: false },
    shots: shots("hex-strategy", 7),
    stack: ["Godot 4", "GDScript"],
    facts: [
      "Five factions loaded from data, 16 units each; head-to-head win rates stay within 43-56% at equal gold",
      "Hero skills, a 16-spell mage guild, unit abilities and walled sieges with towers",
      "Map and campaign editors, a touch layout for phones; 444 tests"
    ],
    links: []
  },
  {
    id: "blast-and-grab",
    title: "Blast & Grab",
    year: "2026",
    tagline: "Roblox game: jump into a cannon, stop the needle on green, steer and flip through the air, then grab every item and pet around you before heading home to sell and upgrade.",
    short: "Roblox cannon game: launch, flip, grab pets and loot, fly farther.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/blast-and-grab/gameplay.mp4", poster: "assets/blast-and-grab/cover.webp", portrait: false },
    shots: shots("blast-and-grab", 7),
    stack: ["Roblox Studio", "Luau"],
    facts: [
      "15 zones on one seamless 10 km road, from a meadow to space",
      "74 pets that earn coins while you are away, 22 cannons, gear, quests and speedrun boards",
      "Progress curve tuned with a simulation of the whole economy; Turkish and English"
    ],
    links: [{ label: "Play on Roblox", url: "https://www.roblox.com/games/139046807314706" }]
  },
  {
    id: "skip-and-dive",
    title: "Skip & Dive",
    year: "2026",
    tagline: "One-touch rhythm runner. Skip, skip again, then dive: through logs, under water, across ice. Each of the five levels is synced to its own track.",
    short: "One-touch rhythm runner: five levels, each synced to its own track.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/skip-and-dive/gameplay.mp4", poster: "assets/skip-and-dive/cover.webp", portrait: false },
    shots: shots("skip-and-dive", 7),
    stack: ["Unity 6", "C#", "Fixed-step sim", "skia-python", "numpy audio"],
    facts: [
      "The music is the clock; the same taps give the same run at 30, 60 and 120 FPS",
      "A bot finishes every level and measures how early or late each tap can be (tightest window 99 ms)",
      "The whole world is drawn in 6-10 draw calls with one shader"
    ],
    links: []
  },
  {
    id: "color-path",
    title: "Color Path",
    year: "2025",
    tagline: "Slide colored cubes along fixed paths to their own finish tiles. Every step peels a layer and stepping on the wrong color loses the level, so the order of moves is the puzzle. 197 levels in a 2D and a 3D mode.",
    short: "Slide colored cubes to their finish tiles; the order of moves is the puzzle.",
    tags: ["mobile", "tools"],
    media: { type: "clip", src: "assets/color-path/promo.mp4", poster: "assets/color-path/cover.webp", portrait: false },
    shots: shots("color-path", 7),
    stack: ["Unity 6", "C#", "URP", "DOTween", "Editor tooling"],
    facts: [
      "Rules live in a plain C# simulation with a solver; a bot plays every level with it to prove each one can be solved",
      "Level authoring tool inside the Unity Editor; the same levels drive both the 2D and the 3D view",
      "Undo, hints, star ratings, a daily puzzle and level select; Turkish and English"
    ],
    links: []
  },
  {
    id: "snake-color",
    title: "Snake Color",
    year: "2025",
    tagline: "One-thumb arcade snake: tap left or right to steer, eat colored dots, and three of the same color in your tail pop. Keep the tail short or the run ends.",
    short: "One-thumb snake: three of the same color in your tail pop.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/snake-color/gameplay.mp4", poster: "assets/snake-color/cover.webp", portrait: false },
    shots: shots("snake-color", 6),
    stack: ["Unity 6", "C#", "Input System"],
    facts: [
      "Dots spawn with Poisson disc sampling so colors never clump",
      "Tail segments sit on the head's path by arc length (ring buffer), so spacing stays even at any speed",
      "Core rules in plain C# with 35 EditMode tests; the Android build is about 21 MB"
    ],
    links: []
  },
  {
    id: "siege-defender",
    title: "Siege Defender",
    year: "2026",
    tagline: "Lane-based tower defense with a squad-collecting meta. Place units on the grid, hold the line against waves, then recruit, train and build squads between stages.",
    short: "Tower defense on a grid: place units, hold the line, build squads.",
    tags: ["ai", "tools"],
    media: { type: "clip", src: "assets/siege-defender/gameplay.mp4", poster: "assets/siege-defender/cover.webp", portrait: false },
    shots: shots("siege-defender", 7),
    stack: ["Unity 6", "C#", "GitHub Actions"],
    facts: [
      "Deterministic battle simulation with command recording and replay",
      "Recruitment banners with rate tables, 10-pulls and history; squads, daily tasks, shop and story scenes",
      "Stage, unit, enemy and story editors; 674 EditMode and 40 PlayMode tests"
    ],
    links: []
  },
  {
    id: "yolcu",
    title: "Yolçu",
    year: "2026",
    tagline: "Travel guide website for Azerbaijan built around a map that never leaves the screen: pick a region, read about a place, save it, and let the trip planner lay out your days.",
    short: "Website: a map-first travel guide to Azerbaijan with a trip planner.",
    tags: ["web"],
    media: { type: "clip", src: "assets/yolcu/gameplay.mp4", poster: "assets/yolcu/cover.webp", portrait: false },
    shots: shots("yolcu", 5),
    stack: ["TypeScript", "MapLibre GL", "Vite"],
    facts: [
      "532 places in 74 districts and 14 regions, in Azerbaijani, Russian and English",
      "The planner runs in the browser and works around opening hours and driving times",
      "Prerendered static pages that also work offline"
    ],
    links: []
  },
  {
    id: "unblock-road",
    title: "Unblock Road 3D – Car Slider",
    year: "2023–2024 · 2KeK Games · published on Google Play, now removed",
    tagline: "Timing puzzle on looping tracks: tap the red, yellow and blue buttons to move lifts, rotate corners and open bridges before your car gets there. 50+ levels, 30+ cars, 50K+ downloads.",
    short: "Timing puzzle on looping tracks: move lifts and bridges before your car arrives.",
    yearShort: "2023–24 · 2KeK Games · was on Google Play",
    tags: ["mobile"],
    team: true,
    media: { type: "clip", src: "assets/unblock-road/gameplay.mp4", poster: "assets/unblock-road/cover.webp", portrait: true },
    shots: shots("unblock-road", 8),
    // proof (optional): a highlighted result with a screenshot and its source.
    proof: {
      stat: "50K+", label: "downloads on Google Play",
      img: "assets/unblock-road/playstore_50k.webp",
      url: "https://web.archive.org/web/20240416075853/https://play.google.com/store/apps/details?id=com.carslider3D",
      source: "Store page, archived April 2024"
    },
    stack: ["Unity", "C#", "PlayFab", "AdMob", "Singular", "Unity Mediation"],
    facts: [
      "Integrated PlayFab, AdMob, Singular and Unity Mediation, built new features and fixed bugs in the live game",
      "Resolved Android build problems caused by the third-party SDKs"
    ],
    links: [{ label: "Full gameplay (YouTube)", url: "https://www.youtube.com/watch?v=JQGjoKK6S9E" }]
  },
  {
    id: "bear-tower",
    title: "Bear Tower",
    year: "2026",
    tagline: "A tower of cube bears on a tree stump. Tap a bear and it runs the way it faces, so find the ones with a clear path, fill the boats by color and chain taps into a honey storm.",
    short: "Tap-away puzzle with a tower of cube bears: clear the path, fill the boats.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/bear-tower/gameplay.mp4", poster: "assets/bear-tower/cover.webp", portrait: true },
    shots: shots("bear-tower", 7),
    stack: ["Unity 6", "C#", "URP", "Blender scripts", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "48 levels of three kinds (classic, boats, camouflage) on five tower shapes; tests prove that every one can be solved",
      "Boat levels are tuned with simulated players, and 136 tests cover the rules and the screens",
      "Bears come out of Blender scripts at 553-841 triangles and share one 64×128 palette texture; 59 FPS on a budget phone"
    ],
    links: []
  },
  {
    id: "word-trio",
    title: "Word Trio",
    year: "2026",
    tagline: "Word puzzles on a writing desk: three half-hidden words share one tray of letters. 48 levels add crossings, a surplus letter, frozen rows, a cipher and a hidden fourth word.",
    short: "Three half-hidden words, one tray of letters, six kinds of puzzle.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/word-trio/gameplay.mp4", poster: "assets/word-trio/cover.webp", portrait: true },
    shots: shots("word-trio", 7),
    stack: ["Unity 6", "C#", "URP", "TextMeshPro", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "Six puzzle types across six desks, a daily trio with a streak and a timed classic mode",
      "Word lists in 10 languages, with the rules in a Unity-free C# core",
      "98 EditMode and 40 PlayMode tests; touch, mouse or full keyboard play"
    ],
    links: []
  },
  {
    id: "chonky-bowl",
    title: "Chonky Bowl",
    year: "2026",
    tagline: "Bubble shooter with cats. Match three and they drop into the bowl as food, and your own cat eats, gets rounder and wears whatever you bought it.",
    short: "Cat bubble shooter: match three, fill the bowl, feed your cat.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/chonky-bowl/gameplay.mp4", poster: "assets/chonky-bowl/cover.webp", portrait: true },
    shots: shots("chonky-bowl", 7),
    stack: ["Unity 6", "C#", "URP", "skia-python", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "48 levels on four streets and a two-minute classic mode",
      "No physics engine: own hex grid and bounce paths; a solver plays every level to measure it",
      "54 pieces for the cat and its room; all 2D art is drawn by Python scripts; 111 tests"
    ],
    links: []
  },
  {
    id: "brain-test",
    title: "Brain Test-style puzzle",
    year: "2023 · L8 Studios",
    tagline: "Trick-question puzzles where the answer is hidden in the scene: drag the sun out from behind the clouds, move a car, fix a broken bridge.",
    short: "Trick-question puzzles where the answer hides in the scene.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/brain-test/gameplay.mp4", poster: "assets/brain-test/cover.webp", portrait: true },
    shots: shots("brain-test", 4),
    stack: ["Unity", "C#"],
    facts: ["Each level has its own touch-driven logic (drag, tap, combine objects)"],
    links: []
  },
  {
    id: "sosyo-balikesir",
    title: "Sosyo Balıkesir",
    year: "2022 · DijitalAdam (internship) · built for Balıkesir Metropolitan Municipality, was on Google Play and the App Store",
    tagline: "Location-based social app for a city: walk around Balıkesir on a 3D map, collect tokens at real places, answer quiz questions and trade tokens for rewards.",
    short: "Location-based city app: collect tokens on a 3D map, answer quizzes, win rewards.",
    yearShort: "2022 · DijitalAdam · was on Google Play / the App Store",
    tags: ["mobile"],
    team: true,
    media: { type: "image", src: "assets/sosyo-balikesir/cover.webp" },
    reel: { type: "images", srcs: ["assets/sosyo-balikesir/cover.webp", "assets/sosyo-balikesir/shot1.webp", "assets/sosyo-balikesir/shot2.webp"] },
    shots: shots("sosyo-balikesir", 5),
    stack: ["Unity", "C# / .NET", "Photon", "GoMap", "Laravel (backend)", "UnityWebRequest"],
    facts: [
      "Built the real-time multiplayer part with Photon and the 3D city map with GoMap",
      "Connected the Unity client to the Laravel REST API with UnityWebRequest and tested the endpoints with Postman"
    ],
    links: [{ label: "Archived website", url: "https://web.archive.org/web/20240621064553/https://www.sosyobalikesir.com/nasil-kullanilir" }]
  },
  {
    id: "bingo",
    title: "Bingo 75",
    year: "2026",
    tagline: "75-ball bingo on paper cards with an ink stamp. 96 sheets change the rules as you go: golden ink, folded corners, fading numbers, carbon copies and two cards at once.",
    short: "75-ball bingo on paper: 96 sheets that keep changing the rules.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/bingo/gameplay.mp4", poster: "assets/bingo/cover.webp", portrait: true },
    shots: shots("bingo", 7),
    stack: ["Unity 6", "C#", "URP", "DOTween", "skia-python", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "96 sheets in 12 blocks, a daily card, quests, a stamp album and a stationery shop with 40 pieces",
      "A bot plays every sheet to set its time limit and star scores",
      "Quick marks build a tempo worth up to double points; 10 languages"
    ],
    links: []
  },
  {
    id: "marble-run-off",
    title: "Marble Run-Off",
    year: "2026",
    tagline: "A glass marble on a wooden toy track. Swipe between three lanes, jump, duck and smash through 40 courses in four rooms, or race three other marbles to the flag.",
    short: "A glass marble on a wooden toy track: 40 courses, races and an endless run.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/marble-run-off/gameplay.mp4", poster: "assets/marble-run-off/cover.webp", portrait: true },
    shots: shots("marble-run-off", 7),
    stack: ["Unity 6", "C#", "Ray-marched glass shader", "Blender scripts", "skia-python", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "No physics engine: the rules run headless, so a bot finishes all 40 courses in the test suite (174 tests)",
      "19 marbles drawn with a small ray-marching glass shader; 78 low-poly models share one texture",
      "Daily course, endless mode, quests and a mastery track; 10 languages"
    ],
    links: []
  },
  {
    id: "speedball",
    title: "Speed Ball",
    year: "2026",
    tagline: "Three-lane ball runner above the clouds. Swipe between lanes, jump the hurdles, duck under beams and dash through bricks on 40 levels, a daily run or an endless one.",
    short: "Three-lane ball runner: jump, duck and dash through 40 levels.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/speedball/gameplay.mp4", poster: "assets/speedball/cover.webp", portrait: true },
    shots: shots("speedball", 7),
    stack: ["Unity 6", "C#", "URP", "Blender", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "26 platforms built in code from JSON track data",
      "An autopilot plays the levels to test them and to set the star scores",
      "Wing, magnet and shield pickups, 36 shop pieces; 10 languages"
    ],
    links: []
  },
  {
    id: "tombala-express",
    title: "Tombala Express",
    year: "2026",
    tagline: "Timed tombala on a night train. Numbers flip on a split-flap board, you punch real holes in a long ticket, and a good streak builds steam for a ×5 express.",
    short: "Timed tombala on a night train with a split-flap board.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/tombala-express/gameplay.mp4", poster: "assets/tombala-express/cover.webp", portrait: true },
    shots: shots("tombala-express", 7),
    stack: ["Unity 6", "C#", "skia-python", "numpy audio", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "56 stations in seven regions, conductor duels, daily, night and special runs, and a weekly line",
      "A console tool plays each station with bots to set the star scores; 156 tests",
      "6 locomotives and 12 wagons to collect, a postcard album; 24 draw calls during play"
    ],
    links: []
  },
  {
    id: "jam-jar",
    title: "Jam Jar",
    year: "2026",
    tagline: "Fruit shooter in a paper-cut kitchen. Match three to pop them, drop whole clusters into the jars, and work around walnuts, parcels, twin stems and unripe fruit.",
    short: "Fruit shooter in a paper-cut kitchen: match three, fill the jars.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/jam-jar/gameplay.mp4", poster: "assets/jam-jar/cover.webp", portrait: true },
    shots: shots("jam-jar", 7),
    stack: ["Unity 6", "C#", "uGUI", "skia-python", "numpy audio", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "80 levels on ten pantry shelves, an order of the day and a 90-second rush",
      "Shot counts per level are balanced by a bot",
      "Jokers and a shop with 25 pieces; 10 languages"
    ],
    links: []
  },
  {
    id: "three-line-press",
    title: "Three Line Press",
    year: "2026",
    tagline: "Calm word game set in a print shop. Fill in three words from the type case, pull the lever, and the page you set really gets printed, mistakes included.",
    short: "Word game in a print shop: set three words, then print the page.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/three-line-press/gameplay.mp4", poster: "assets/three-line-press/cover.webp", portrait: true },
    shots: shots("three-line-press", 7),
    stack: ["Unity 6", "C#", "Custom ink shader", "skia-python", "numpy audio", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "12 jobs and 96 sheets per language in 10 languages, with rules such as chains, mirrored type, two inks and broken letters",
      "A generator keeps only sheets with exactly one solution; tests check every sheet and 366 daily ones per language",
      "Lay out your own posters, and collect a weekly gazette from the daily sheets; 280 tests"
    ],
    links: []
  },
  {
    id: "bingo-l8",
    title: "Bingo",
    year: "2023 · L8 Studios",
    tagline: "Timed 75-ball bingo: balls roll in from the machine, you tap the matching numbers before they go, and fill a line to call Bingo.",
    short: "Timed 75-ball bingo: tap the numbers before they roll away.",
    tags: ["mobile"],
    media: { type: "clip", src: "assets/bingo-l8/gameplay.mp4", poster: "assets/bingo-l8/cover.webp", portrait: true },
    shots: shots("bingo-l8", 4),
    stack: ["Unity", "C#"],
    facts: [
      "Power-ups such as extra time and pick-a-number, plus combo callouts for fast taps"
    ],
    links: []
  },
  {
    id: "crate-yard",
    title: "Crate Yard",
    year: "2026",
    tagline: "3D tap-away puzzle on a harbour quay. Each crate has an arrow; tap the ones with a clear path and they slide off onto the belt. Ropes, powder, ice and chained pairs get in the way.",
    short: "3D tap-away puzzle: tap crates with a clear path to slide them off.",
    tags: ["mobile", "ai", "tools"],
    media: { type: "clip", src: "assets/crate-yard/gameplay.mp4", poster: "assets/crate-yard/cover.webp", portrait: true },
    shots: shots("crate-yard", 7),
    stack: ["Unity 6", "C#", "Blender scripts", "GPU instancing", "skia-python", "numpy audio", "WebGL", "AdMob", "Unity IAP"],
    facts: [
      "120 loads on ten quays in five kinds of weather, a daily load and a quay to build up",
      "Levels are built backwards, so every one is solvable; tests solve all 120 plus two years of daily loads",
      "130-crate level in 32 draw calls, zero allocations per frame"
    ],
    links: []
  },
  {
    id: "sweet-fruit",
    title: "Sweet Fruit Tasty Match Puzzle",
    year: "2023–2024 · 2KeK Games · published on the App Store, now removed",
    tagline: "Fruit match-3 puzzle with a level map: match fruits within the move limit, collect the target counts and climb through 500+ levels.",
    short: "Fruit match-3 with a level map and 500+ levels.",
    yearShort: "2023–24 · 2KeK Games · was on the App Store",
    tags: ["mobile"],
    team: true,
    media: { type: "image", src: "assets/sweet-fruit/cover.webp" },
    shots: shots("sweet-fruit", 2),
    stack: ["Unity", "C#", "PlayFab", "IronSource", "Unity Mediation", "Singular"],
    facts: [
      "Added 500+ new levels and built new features in the live game",
      "Integrated PlayFab cloud save, IronSource and Unity Mediation ads and Singular attribution"
    ],
    links: []
  },
  {
    id: "idle-restaurant",
    title: "Idle Restaurant Food Manager",
    year: "2023–2024 · 2KeK Games · published on the App Store, now removed",
    tagline: "Idle management game: run and upgrade the floors of a restaurant tower, hire staff, and keep earning while you are away.",
    short: "Idle game: run and upgrade a restaurant tower.",
    yearShort: "2023–24 · 2KeK Games · was on the App Store",
    tags: ["mobile"],
    team: true,
    media: { type: "image", src: "assets/idle-restaurant/cover.webp" },
    shots: shots("idle-restaurant", 3),
    stack: ["Unity", "C#", "PlayFab", "IronSource", "Unity Mediation", "Singular"],
    facts: [
      "Integrated PlayFab cloud save, IronSource and Unity Mediation ads and Singular attribution",
      "Fixed third-party SDK build issues and debugged on iOS and Android devices"
    ],
    links: []
  }
];
