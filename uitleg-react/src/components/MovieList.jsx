import Movie from './Movie'
import data from'../data'
import { useState } from'react'
const MovieList = () => {
    const [movies,setMovies] = useState(data);
    return ( 
        <section className='movieList'>
            {movies.map((movie)=>(
                <Movie title={movie.title} author={movie.author}></Movie> 
            ))}
  
        </section>
     );
}
 
export default MovieList;