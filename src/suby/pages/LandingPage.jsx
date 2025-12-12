import React, { useState, useEffect } from 'react';
import TopBar from '../components/TopBar';
import ItemsDisplay from '../components/ItemsDisplay';
import Chains from '../components/Chains';
import FirmCollections from '../components/FirmCollections';
import SearchResults from '../components/SearchResults';
import Recommendations from '../components/Recommendations';
import { API_URL } from '../api';

const LandingPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const username = localStorage.getItem("username");  // ⭐ Get stored name

  useEffect(() => {
    if (searchQuery.trim()) {
      const timeoutId = setTimeout(async () => {
        try {
          const response = await fetch(
            `${API_URL}/api/search?query=${encodeURIComponent(searchQuery)}`
          );

          const data = await response.json();
          setSearchResults(data.firms || []);
        } catch (err) {
          console.error('Search failed:', err);
          setSearchResults([]);
        }
      }, 500);

      return () => clearTimeout(timeoutId);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  return (
    <div>
      <TopBar setSearchQuery={setSearchQuery} username={username} />

      {searchQuery.trim() ? (
        <SearchResults firms={searchResults} searchQuery={searchQuery} />
      ) : (
        <div className="landingSection">
          <ItemsDisplay />
          <Recommendations />
          <Chains />
          <FirmCollections />
        </div>
      )}
    </div>
  );
};

export default LandingPage;
