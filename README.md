# ✈️ TravelIn — Live Flight & Hotel Search Platform

> A travel web app that searches real-time flights and hotels, shows live destination weather, and estimates your total trip cost — all powered by live APIs, zero frameworks.

![TravelIn Hero](https://travel-in-taupe.vercel.app/travelinhero.avif)

---

## 🌐 Live Demo

**🔗 [travel-in-taupe.vercel.app](https://travel-in-taupe.vercel.app)**

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [File Structure](#file-structure)
- [APIs Used](#apis-used)
- [How It Works](#how-it-works)
- [Pages](#pages)
- [Lighthouse Scores](#lighthouse-scores)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Team](#team)
- [Project Info](#project-info)

---

## 🧭 About

**TravelIn** is a client-side travel discovery platform. Users can:

- 🔍 Search flights between any two cities with live prices
- 🏨 Browse nearby hotel listings at their destination
- 🌤️ See real-time weather at the destination
- 💰 Get an instant trip cost estimate (cheapest flight + avg hotel/night)

Built as a **2nd semester micro project** at **MITS Gwalior** — engineered with live APIs, a Lighthouse performance score of **96**, and a perfect SEO score of **100**.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Live Flight Search** | Flight fares, airlines, stops, durations & booking links via **Travelpayouts Aviasales API** |
| 🏨 **Hotel Discovery** | Nearby hotel listings with city geocoding, star ratings & estimated nightly pricing via **Geoapify Places API** |
| 🌤️ **Destination Weather** | Current weather badge pulled from OpenWeatherMap |
| 💰 **Trip Cost Estimator** | Auto-calculates cheapest flight + avg hotel cost |
| 🏙️ **Dynamic Destination Hero** | City photo from Unsplash based on destination name |
| 🌙 **Dark / Light Mode** | Theme toggle with smooth transition |
| 💱 **Currency Display** | Prices converted across INR (₹), USD ($), EUR (€), and GBP (£) |
| 📤 **Share Trip** | Shareable results link |
| ✈️ **One-way & Round-trip** | Supports both trip types |
| 🔎 **Airport Autocomplete** | City/airport search for origin & destination |

---

## 🛠️ Tech Stack

```
Frontend     →  HTML5, CSS3, Vanilla JavaScript
Deployment   →  Vercel
APIs         →  Travelpayouts Aviasales · Geoapify Places · OpenWeatherMap · Unsplash
Routing      →  URL Query Parameters (URLSearchParams)
Proxy        →  /api/ serverless functions (Vercel)
```

> **No frameworks. No build tools. No database.**
> Pure HTML + CSS + JS, deployed as a static site with Vercel serverless API routes for secure key handling.

---

## 📁 File Structure

```
TravelIn/
│
├── index.html                   # Landing page — hero + CTA
├── home.html                    # Search page — navbar form, discover section
├── api.html                     # Results page — flights, hotels, weather
│
├── style.css                    # Landing page styles
├── home.css                     # Home/search page styles
├── api.css                      # Results page styles
│
├── script.js                    # Results page logic (flights, hotels, weather, currency)
├── search.js                    # Autocomplete & search form logic
├── config.js                    # API config / constants
├── proxy.js                     # Client-side proxy helper
│
├── api/                         # Vercel serverless functions (API proxy)
│   ├── flights.js               # Travelpayouts Aviasales Data API proxy
│   └── hotels.js                # Geoapify Geocoding + Places API proxy
│
├── travelinhero.avif            # Hero image (landing page)
├── traveliniconplane.svg        # Plane icon (branding)
├── deckchairs-355596_1280.jpeg  # Beach hero image
│
├── .gitignore
├── .gitattributes
└── desktop.ini
```

> **Why the `/api` folder?**
> API keys (`TRAVELPAYOUTS_TOKEN` and `GEOAPIFY_API_KEY`) are never exposed in client-side JS. Vercel serverless functions in `/api` act as a secure proxy — the browser calls `/api/flights` and `/api/hotels`, which call the upstream APIs server-side with keys stored in Vercel Environment Variables.

---

## 🔌 APIs Used

### 1. ✈️ Travelpayouts Aviasales Data API (`/api/flights`)
- Queries `aviasales/v3/prices_for_dates` for flight fares, airlines, durations, stops, and booking links
- Falls back to month-level (`YYYY-MM`) search when an exact date returns no cached offers
- Secured server-side with `TRAVELPAYOUTS_TOKEN`

### 2. 🏨 Geoapify Places & Geocoding API (`/api/hotels`)
- Geocodes the destination city name into coordinates (`v1/geocode/search`)
- Queries nearby hotels using `v2/places` (`categories=accommodation.hotel`)
- Computes estimated USD nightly rates by star rating for the Trip Summary calculator
- Secured server-side with `GEOAPIFY_API_KEY`

### 3. 🌤️ OpenWeatherMap
- Fetches **current weather** for the destination city
- Displayed as a badge on the results hero (e.g. *"40°C, Clouds"*)

### 4. 🖼️ Unsplash
- Fetches a **high-quality city photo** based on destination name
- Used as the dynamic background on the results page hero and fallback hotel cards

---

## ⚙️ How It Works

```
User fills search form on home.html
            ↓
Form data encoded into URL query string
            ↓
api.html reads params via URLSearchParams
            ↓
Parallel fetch calls fired to /api/* serverless routes
  ├── /api/flights  → Travelpayouts Aviasales  → Flight cards
  ├── /api/hotels   → Geoapify Places          → Hotel cards
  ├── OpenWeatherMap API                       → Weather badge
  └── Unsplash API                             → Hero image
            ↓
DOM updated dynamically with live results
```

### Example URL
```
/api.html
  ?origin=DEL&originName=New+Delhi
  &dest=BOM&destName=Mumbai
  &date=2027-01-01
  &originSkyId=DEL&originEntityId=95673567
  &destSkyId=BOM
  &tripType=one-way&passengers=1
```

---

## 📄 Pages

### `index.html` — Landing
- Full-screen AVIF hero with animated tagline
- Single *"Explore Now"* CTA → `home.html`

### `home.html` — Search
- Persistent navbar with embedded flight search form
- One-way / Round-trip toggle
- Airport autocomplete
- Date picker + passenger counter
- Popular routes, features section, about section

### `api.html` — Results
- Destination hero with Unsplash photo + live weather
- **Trip summary bar** — cheapest flight · avg hotel/night · total trip cost
- Flight cards — airline logo, flight number, times, duration, direct/stops badge, price, Book CTA
- Hotel cards — photo, name, star rating, review score + count, estimated price/night, View Rooms CTA
- Flights ↔ Hotels tab switcher
- Currency selector (`USD`, `INR`, `EUR`, `GBP`) · Share button · Back button

---

## 📊 Lighthouse Scores

> Tested on `home.html` — Chrome DevTools Lighthouse

| Category | Score | |
|---|---|---|
| ⚡ Performance | **96 / 100** | 🟢 |
| ♿ Accessibility | **91 / 100** | 🟢 |
| ✅ Best Practices | **77 / 100** | 🟠 |
| 🔍 SEO | **100 / 100** | 🟢 |

---

## ⚠️ Known Limitations

| Issue | Details |
|---|---|
| Estimated hotel pricing | Geoapify Places returns real hotels and locations, not live nightly room rates — prices are estimated by star rating |
| Generic / duplicate hotel images | Unsplash fallback queries can return repeated or generic travel photos |
| Rating badge scale | Hotel rating badge currently displays `/10` while scores from `api/hotels.js` are on a `/5` scale |
| Legacy price calendar call | `renderPriceCalendar()` in `script.js` still calls the deprecated RapidAPI Sky Scrapper endpoint (`403` in console) |
| No sorting / filtering | Flights can't be sorted by price or duration yet |

---

## 🚀 Future Improvements

- [ ] Complete UI/UX website redesign (tracked in Issue #1)
- [ ] Fix hotel rating badge scale (`/5` instead of `/10`) and deduplicate fallback imagery
- [ ] Remove legacy `renderPriceCalendar()` RapidAPI call
- [ ] Flight sorting — by price · duration · departure time
- [ ] Mobile-optimized navbar search bar

---

## 👥 Team

| Name | GitHub |
|---|---|
| **Gaurav Arya** | [@ui-gaurav](https://github.com/ui-gaurav) |
| **Manshi Gupta** | [@ui-manshi](https://github.com/ui-manshi) |
| **Kashish Gurjar** | [@kashishcodes13](https://github.com/kashishcodes13) |

---

## 👨‍💻 Project Info

| | |
|---|---|
| **Type** | Micro Project (Team of 3) |
| **Semester** | 2nd Semester |
| **Institute** | Madhav Institute of Technology & Science (MITS), Gwalior |
| **Deployed on** | Vercel |
| **Languages** | JavaScript 49% · CSS 35% · HTML 16% |
| **Year** | 2026 |

---

## 📜 Credits

| Service | Usage |
|---|---|
| [Travelpayouts Aviasales](https://www.travelpayouts.com) | Flight fares, routes, durations & booking links |
| [Geoapify](https://www.geoapify.com) | City geocoding & nearby hotel listings |
| [OpenWeatherMap](https://openweathermap.org) | Live destination weather |
| [Unsplash](https://unsplash.com) | Destination photography |
| [Vercel](https://vercel.com) | Hosting + serverless API proxy |

---

<div align="center">

**[🌐 Live Demo](https://travel-in-taupe.vercel.app)** · **[📂 Repository](https://github.com/ui-gaurav/TravelIn)**

*"Built for learning. Deployed like production."*

</div>

## License

MIT © 2026 Gaurav Arya, Manshi Gupta & Kashish Gurjar. See [LICENSE](LICENSE).