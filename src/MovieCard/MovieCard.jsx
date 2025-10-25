import React from "react";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img
         src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200'}
         alt={movie.Title}
         onClick={() => window.open(`https://www.imdb.com/title/${movie.imdbID}`, '_blank')}
       />
       <h3>{movie.Title}</h3>
       <p>{movie.Year}</p>
       <p>Type: {movie.Type}</p>
    </div>
  );
}
export default MovieCard;
