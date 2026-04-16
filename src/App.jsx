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
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!searchQuery) return;
    fetchMovies();
  }, [searchQuery]);

  const fetchMovies = async () => {
    try {
      const response = await axios.get(fetchapis.api_url, {
        params: {
          apikey: fetchapis.api_key,
          s: searchQuery,
        },
      });
      if (response.data.Response === 'True') {
        setMovies(response.data.Search);
        setError('');
      } else {
        setMovies([]);
        setError(response.data.Error);
      }
    } catch (err) {
      console.error('Error fetching movie data', err);
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <Router basename="/sohankisara.dev.in/Projects/Movies">
      <Routes>

        {/* HOME — SearchBar + results only here */}
        <Route
          path="/"
          element={
            <div className="App">
              <SearchBar onSearch={setSearchQuery} />
              {error && <p className="error-message">{error}</p>}
              <MovieList movies={movies} />
            </div>
          }
        />

        {/* QUOTE — completely separate page, no SearchBar */}
        <Route path="/quote" element={<Quote />} />

      </Routes>
    </Router>
  );
}

export default App;