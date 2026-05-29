# CineProps — React Props Assignment

A simple movie listing page built with ReactJS as part of the Geekster React Props assignment (HW2).

## What it does

Shows a grid of movie cards. Each card displays the movie name, release year, runtime, genre tags, rating, and a short description. All the data lives in a single JSON file and gets passed down to components using props.

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx       
│   ├── Navbar.css
│   ├── MovieCard.jsx    ← renders one movie, receives data as props
│   └── MovieCard.css
├── data/
│   └── movies.json      ← all movie data stored here
├── App.jsx              ← maps over JSON and passes props to MovieCard
├── App.css
└── index.js
```

## How props are used

`App.jsx` reads from `movies.json` and maps over the array. For each movie it renders a `<MovieCard />` and passes the data as props:

```jsx
<MovieCard
  name={movie.name}
  releaseYear={movie.releaseYear}
  duration={movie.duration}
  genre={movie.genre}
  description={movie.description}
  image={movie.image}
  rating={movie.rating}
/>
```

`MovieCard.jsx` receives these as function parameters and uses them to render the card.

## Getting started

```bash
npm install
npm start
```

App runs on `http://localhost:3000`

## Tech used

- ReactJS
- Plain CSS (no libraries)
- JSON for data

## Movies included

Inception, Interstellar, The Dark Knight, Pulp Fiction, The Shawshank Redemption, Parasite
