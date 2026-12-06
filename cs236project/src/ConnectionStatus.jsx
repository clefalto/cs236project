import React, { useState, useEffect } from 'react';

function ConnectionStatus() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/test-db');
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const result = await response.text();
        setData(result); 
      } catch (err) {
        setError(err.message); 
      } finally {
        setLoading(false); 
      }
    };

    fetchData(); 
  }, []); // [] ensures this effect runs exactly once when the component loads

  
  if (loading) return <div>Loading data...</div>;
  if (error) return <div>Error connecting to database: {error}</div>;

  return (
    <div>
      <p>Successfully connected to database: {data}</p>
    </div>
  );
}

export default ConnectionStatus;
