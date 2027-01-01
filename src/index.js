import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Keep old portfolio bookmarks pointing to the corresponding section.
const section = window.location.pathname.match(/^\/(about|projects|contact)\/?$/);
if (section) window.history.replaceState(null, '', `/#${section[1]}`);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
);
