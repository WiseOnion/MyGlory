import { useState, useEffect } from 'react';

export const useSearch = (initialQuery = '') => {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setResults([{ id: 1, name: 'Mock Result' }]);
        setLoading(false);
      }, 500);
    } else {
      setResults([]);
    }
  }, [query]);

  return { query, setQuery, results, loading };
};