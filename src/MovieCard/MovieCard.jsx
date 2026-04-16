import React from 'react';
import './MovieCard.css';

function MovieCard({ movie }) {
  const handleClick = () => {
    window.open(`https://www.imdb.com/title/${movie.imdbID}`, '_blank');
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/200x300/111316/6b7280?text=No+Poster'}
        alt={movie.Title}
      />
      <div className="movie-card-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
        <span className="movie-type">{movie.Type}</span>
      </div>
    </div>
  );
}

export default MovieCard;