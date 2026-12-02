import React, { useState, useEffect } from 'react';

function DatabaseConnection() {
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
        setData(result); // Update state with the fetched data
      } catch (err) {
        setError(err.message); // Handle network or parsing errors
      } finally {
        setLoading(false); // Turn off the loading state
      }
    };

    // 2. Call the function immediately on component mount
    fetchData(); 
  }, []); // [] ensures this effect runs exactly once when the component loads

  // 3. Conditional rendering based on request state
  if (loading) return <div>Loading data...</div>;
  if (error) return <div>Error connecting to database: {error}</div>;

  return (
    <div>
      <h2>Successfully connected to database:</h2>
      <pre>{data}</pre>
    </div>
  );
}

export default DatabaseConnection;
