import React from "react";
import MovieCard from "../MovieCard/MovieCard";

function movieList({movies}){
    console.log("movie list rendered");
    
    return(
        <div className='movie-List'>
            {
                    movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)
            }
        </div>
    )
}

export default React.memo(movieList);