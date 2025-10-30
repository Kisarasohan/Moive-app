import React, {useState} from 'react';
import './SearchBar.css';
import { Link } from 'react-router-dom';
import { Quote } from '../Quotes/Quote';

function SearchBar({onSearch}) {
    const [SearchQuery, setSearchQuery] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const  toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    const handleChange = (e) => {
      setSearchQuery(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(SearchQuery);
    }
    console.log("search  bar rendered"+isMenuOpen);
    console.log("value  of search in searchbar.js" + SearchQuery);
    
    return(
      <>
      
      <nav className='navbar'>
        <h2 className="app-heading">Find It - The Ultimate Movie Search Tool </h2>
        <div className='navbar-container'>
        <div className='navbar-toggle' onClick={toggleMenu}>
          <div className='bar'></div>
          <div className='bar'></div>
          <div className='bar'></div>
        </div>
      <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
        {console.log("is nav bar open",isMenuOpen)}
        
        <li className='navbar-item'><Link to="/">Home</Link></li>
        <li className="navbar-item"><Link to="/quote">Quote</Link></li>
        <li className='navbar-item'> 
          <form onSubmit={handleSubmit}> <style align ="right"></style>
            <input
              type="text"
              value={SearchQuery}
              onChange={handleChange}
              placeholder="Search for a movie..."
            />
            <button type="submit">Search</button>
          </form> 
        </li>
     </ul>
      </div>
    </nav>
    </>
    )
}
export default React.memo(SearchBar);