import React , {Suspense} from "react";
//import MovieCard from "../MovieCard/MovieCard";
const MovieCard = React.lazy(() => import('../MovieCard/MovieCard'));

const movieList =({movies})=>{
    console.log("movie list rendered");
    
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