import React, { useState, useEffect } from 'react';

const useFetch = (url, s) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAPI(url, s);
  }, [url, s]);

  const fetchAPI = async (url, s) => {
    try {
      setLoading(true);
      const data = await fetch(`${url}${s}`);
      const jsonData = await data.json();
      setLoading(false);
      setData(jsonData);
    } catch (e) {
      setLoading(false);
      setError('Failed to error', e);
    }
  };

  return {
    loading,
    data,
    error,
  };
};

export default useFetch;
