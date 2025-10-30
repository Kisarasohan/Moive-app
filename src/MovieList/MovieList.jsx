import React , {Suspense} from "react";
//import MovieCard from "../MovieCard/MovieCard";
const MovieCard = React.lazy(() => import('../MovieCard/MovieCard'));

const movieList =({movies})=>{
    console.log("movie list rendered");
    const start = Date.now();
    while (Date.now() - start < 2000) {} // 2-second delay

    
    return(
        <div className='movie-List'>
            <Suspense fallback={<div>Loading....</div>}>
                {
                movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)
             }
            </Suspense>
            
        </div>
    )
}

export default React.memo(movieList);