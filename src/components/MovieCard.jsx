import React from "react";
import "./MovieCard.css";

const MovieCard = (props) => {
  const hours = Math.floor(props.duration / 60);
  const minutes = props.duration % 60;

  return (
    <div className="movie-card">
      <div className="movie-poster-wrapper">
        <img src={props.image} alt={props.name} className="movie-poster" />
        <div className="movie-rating">
          <span className="star">★</span> {props.rating}
        </div>
      </div>
      <div className="movie-info">
        <h2 className="movie-title">{props.name}</h2>
        <div className="movie-meta">
          <span className="meta-item year">{props.releaseYear}</span>
          <span className="dot">·</span>
          <span className="meta-item duration">{hours}h {minutes}m</span>
        </div>
        <div className="genre-tags">
          {props.genre.map((g, index) => (
            <span key={index} className="genre-tag">{g}</span>
          ))}
        </div>
        <p className="movie-description">{props.description}</p>
      </div>
    </div>
  );
};

export default MovieCard;
