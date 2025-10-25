import './App.css';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import fetchapis from './constants/constants';
import SearchBar from './SearchBar/SearchBar';
import MovieList from './MovieList/MovieList';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Quote } from './Quotes/Quote';

function App() {
  const [movies, setMovies] = useState([]);
  const [SearchQuery, setSearchQuery] = useState('');
  const [error,setError] = useState('');
 

  useEffect(() => {
    console.log("inside useEffect");
    
    if(!SearchQuery) return;
    
    fetchMovies();
  },[SearchQuery]);
  
  //function to fetch movies based on search query.
  const fetchMovies = async () => {
    try{
      const response = await axios.get(fetchapis.api_url,{
        params:{
          apikey: fetchapis.api_key,
          s: SearchQuery
        },
      });
      if(response.data.Response === 'True'){
        setMovies(response.data.Search);
        setError('');
      }else{
        setMovies([]);
        setError(response.data.Error);
      }
      console.log("response",response);
      console.log("value  of search in app.js" + SearchQuery);
      
    }catch(error){
      console.error("Error fetching the movie data",error);
    }
  };
  return(
    <Router>
    <div className='App'>
        <SearchBar onSearch={setSearchQuery} />
        {error && <p className='error-message'>{error}</p>}    
    </div>
    <Routes>
        <Route path="/" element={<MovieList movies={movies}/>}/>
        <Route path="/quote" element={<Quote/>}/>
      </Routes>
    </Router>
    
  )
}
export default App;
