import React from "react";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import moviesData from "./data/movies.json";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <h1 className="page-title">Top Picks</h1>
          <p className="page-subtitle">
            {moviesData.length} movies
          </p>
        </div>
        <div className="movies-grid">
          {moviesData.map((movie) => (
            <MovieCard
              key={movie.id}
              name={movie.name}
              releaseYear={movie.releaseYear}
              duration={movie.duration}
              genre={movie.genre}
              description={movie.description}
              image={movie.image}
              rating={movie.rating}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
