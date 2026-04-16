import React, { useState } from 'react';
import axios from 'axios';
import fetchapis from '../constants/constants';
import { Link } from 'react-router-dom';
import './Quote.css';

export const Quote = () => {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      const response = await axios.get(fetchapis.fetch_quotes);
      if (response.data) {
        const q = response.data.split('\n')[0].replace('Quote: ', '');
        setQuote(q);
      }
    } catch (error) {
      console.error('Error fetching quote', error);
      setQuote('Could not fetch a quote. Try again!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quote-page">

      {/* Minimal nav */}
      <nav className="quote-nav">
        <Link to="/" className="quote-nav-brand">🎬 FindIt</Link>
        <Link to="/" className="quote-back">← Back to Search</Link>
      </nav>

      {/* Centered content */}
      <div className="quote-content">
        <h2 className="quote-heading">Quote of the Day</h2>
        <p className="quote-sub">Click the button to get inspired ✨</p>

        {quote && (
          <div className="quote-box">
            <span className="quote-mark">"</span>
            <p className="quote-text">{quote}</p>
          </div>
        )}

        <button
          className={`quote-btn ${loading ? 'loading' : ''}`}
          onClick={fetchQuotes}
          disabled={loading}
        >
          {loading ? 'Fetching...' : quote ? 'Get Another' : 'Get Quote'}
        </button>
      </div>

    </div>
  );
};