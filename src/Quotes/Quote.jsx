import React, { useState } from 'react';
import axios from 'axios';
import fetchapis from '../constants/constants';
export const Quote = () => {

   const [quotes,setQuotes] = useState(['']);
    const fetchQuotes = async () => {
        try {
          
          const response1 = await axios.get(fetchapis.fetch_quotes);
          console.log("response1",response1);
          if(response1.data){
            setQuotes(response1.data);
            console.log("quotes",quotes);
            
          }
        }
        catch (error){
          console.log("Error fetching the quote data",error);
          
        }
      };
    
      const handleChange = (e) => {
        setQuotes(e.target.value);
        fetchQuotes();
      }
      return(
    <div>
    <h2>Quote of the day</h2>
      <button onClick={handleChange}>Get Quote</button>
      <p>{quotes}</p>
    </div>
      )

};
