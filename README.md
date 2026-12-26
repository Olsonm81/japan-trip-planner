# Japan Trip Planner

A single web page that helps a group plan a trip to Japan. You fill the trip one day at a time: choose an activity, pick its day, and repeat until the day is full. Only what still fits is offered. Everyone can heart places, and favorites come first. Each day is one loop of rides from where you stay, and the planner estimates flights, tickets, hotels, trains and taxis. In Okinawa it compares Uber with a rental car, and hotel areas for people who do not stay with family or friends. It works offline after loading, except for street and satellite map detail.

There is no server and no account. Trips and votes stay in each person's browser and move between phones in links.

## Use it

Host the whole `docs/` folder (`index.html` plus `photos/`), for example with GitHub Pages. To use it offline or send one file, take `docs/Japan Trip Planner.html`, which has the photos inside.

- **Trip**: title, dates, travellers, voters, where to stay in Okinawa and last airport. You can keep several trips.
- **Copy my setup link**: sends those settings to others. They confirm before anything changes.
- **Send my votes**: makes a link holding one person's name and votes. A text code works too.

## Build and test

Needs Node 20 or newer. The browser tests also need Chrome.

```
npm install
npm run build      # writes docs/index.html and docs/Japan Trip Planner.html
npm test           # planning rules, then the page at three screen sizes, rental car, kayaks and hotels
npm run privacy    # looks for private words, see below
```

Set `CHROME=/path/to/chrome` if Chrome is somewhere else.

## Files

| Path | What it holds |
| --- | --- |
| `stops_old.json`, `new_stops.json`, `route_stops.json` | Places. Later files win for the same `id` |
| `flights.json` | Airports and fare estimates for the flights to Japan and home |
| `kayak_stops.json` | Kayak trips and rentals in Okinawa, ids 301 and up. `kayak` holds type, guide and minimum age. `boatLike` borrows another island's ferry |
| `patches.json`, `route_patches.json` | Corrections by place `id` |
| `regions.json` | Region introductions |
| `trains.json`, `taxi.json` | Train legs, station access and taxi meters on the mainland |
| `hotels.json`, `src/stay.js` | Okinawa hotel areas, example hotels, prices with sources, and the best area sum |
| `src/roads.json`, `src/rides.json` | Okinawa road graph, taxi meter, tolls and boats |
| `photos/<id>.webp`, `credits.json` | Optional photos. Without one, a place gets a drawing |
| `assets/` | Map models, vehicles and region pictures |
| `src/logic.js`, `src/rides.js`, `src/trains.js` | Planning, road and train rules |
| `src/drive.js`, `src/drive.json` | Uber against rental car sums, default prices, the US license guide and its sources |
| `src/app.js` | The page |
| `src/motion.js`, `src/tour.js` | Animations and the guided tour |

Every optional file can be missing. The build says what it found.

## Add a region

1. Add places to `route_stops.json` with the new `region` name.
2. Add an introduction to `regions.json`.
3. Add its hub, legs and station access to `trains.json`, and its meter to `taxi.json`.
4. Add the name to `REG` in `build.mjs` and to `MAIN` in `src/logic.js`, in travel order from north to south. Add day trips to `NEAR` there.
5. Add its map position and colour next to the other regions in `src/app.js` and `src/art.js`, and take it off the "coming later" list.
6. Optional: `assets/scene_<region>.webp`, listed in `assets/assets.json`.
7. Run the build and the tests.

## Where the numbers come from

Each place links to its own source. The Credits page in the planner lists the sources for roads, meters, trains and maps. Okinawa rides use a rough graph of the main roads, not live directions, so distances are approximate. All prices and times are planning estimates and should be checked before booking.

## Privacy

Nothing in this folder may identify a real person, home or trip. Personal details reach the planner only through a setup link or file.

`tests/privacy.mjs` scans the source, the built page and picture data for a list of words. The list itself is private and lives outside the repository, in `../private/banned.json` or wherever `BANNED` points:

```
{ "terms": ["a regular expression", "another one"] }
```

Run it before every publish. A setup link can contain a pinned starting point, so share it only with people who may know that place.
