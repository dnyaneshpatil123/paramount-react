# Paramount

A movie and TV show discovery app built with React and Vite, powered by [The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api).

Browse trending, popular and top-rated titles, search across movies and TV shows, explore titles by genre, and open detail pages with cast, trailers, similar titles and recommendations.

## Tech Stack

- React 18 + Vite 4
- Redux Toolkit (`home` slice for image configuration and genre maps)
- React Router 6
- Axios
- SCSS (shared mixins in `src/mixins.scss`)
- Vitest for unit tests, ESLint + Prettier for linting/formatting

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API token

Copy `.env.example` to `.env` and add a TMDB **API Read Access Token** (v4 auth):

```bash
cp .env.example .env
```

```dotenv
VITE_APP_TMDB_TOKEN=your_tmdb_read_access_token_here
```

Create a token at <https://www.themoviedb.org/settings/api>. Vite only exposes variables prefixed with `VITE_`, so this token is shipped to the browser by design; use a read-only token and never commit `.env`.

### 3. Run the app

```bash
npm run dev
```

Open the URL printed by Vite (usually <http://localhost:5173>).

## Scripts

| Script                 | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start the Vite dev server with HMR   |
| `npm run build`        | Create a production build in `dist/` |
| `npm run preview`      | Preview the production build locally |
| `npm run lint`         | Run ESLint over the project          |
| `npm run format`       | Format files with Prettier           |
| `npm run format:check` | Check formatting without writing     |
| `npm test`             | Run the Vitest suite once            |
| `npm run test:watch`   | Run Vitest in watch mode             |

## Project Structure

```
src/
├── assets/                 Static images (logos, placeholders)
├── components/             Reusable UI (Header, Carousel, MovieCard, ...)
│   └── errorBoundary/      Top-level render error fallback
├── hooks/
│   └── useFetch.jsx        Data fetching with loading/error state + abort
├── pages/
│   ├── home/               Hero banner + trending/popular/top-rated carousels
│   ├── details/            Detail banner, cast, videos, similar, recommendations
│   ├── explore/            Discover with genre/sort filters + infinite scroll
│   ├── searchResult/       Multi-search with infinite scroll
│   └── 404/                Not-found page
├── store/                  Redux Toolkit store and home slice
├── utils/
│   ├── api.js              Axios wrapper around the TMDB API
│   ├── date.js             Date formatting helpers
│   └── image.js            TMDB image URL helper
├── App.jsx                 Bootstrap config/genres + routes (lazy loaded)
├── index.scss              Global styles, CSS variables, skeleton animation
└── main.jsx                Provider, ErrorBoundary, StrictMode
```

## API Notes

- Image URLs are built from the `/configuration` response and stored in Redux. The store ships with TMDB's default image base URL as a fallback, so images still work if that request fails.
- Genre names are loaded once for both `movie` and `tv` and mapped by id.
- Failed requests surface an error state instead of being rendered as data, and in-flight requests are aborted when a component unmounts or its inputs change.
