import React, { Suspense } from 'react';
//const MovieCard = React.lazy(() => import('../MovieCard/MovieCard'));

const MovieList = ({ movies }) => {
  return (
    <div className="movie-list">
      <Suspense fallback={<div className="loading">Loading movies...</div>}>
        {movies.length === 0 ? (
          <div className="movie-empty">Search for a movie above to get started 🎬</div>
        ) : (
          movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))
        )}
      </Suspense>
    </div>
  );
};

export default React.memo(MovieList);