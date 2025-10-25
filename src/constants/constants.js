// API Endpoints
const fetchapis = {
  api_key : "***",
  api_url : 'https://www.omdbapi.com/',
  fetch_quotes : 'https://thequoteshub.com/api/'
}

// Action Types
const data = {
  FETCH_DATA_REQUEST : 'FETCH_DATA_REQUEST',
  FETCH_DATA_SUCCESS : 'FETCH_DATA_SUCCESS',
  FETCH_DATA_FAILURE : 'FETCH_DATA_FAILURE'
}


// Common Strings
export const APP_NAME = 'My React App';
export const COPYRIGHT_TEXT = '© 2023 My React App. All rights reserved.';

// Routes
export const HOME_ROUTE = '/';
export const ABOUT_ROUTE = '/about';
export const CONTACT_ROUTE = '/contact';

// Other Constants
export const ITEMS_PER_PAGE = 10;
export const DEFAULT_LANGUAGE = 'en';

export default fetchapis;