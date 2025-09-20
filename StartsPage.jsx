import React, { useState, useEffect } from 'react';
import StatsTable from '../components/StatsTable';

function StatsPage() {
  const [stats, setStats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/stats');
        if (!response.ok) {
          throw new Error('Failed to fetch statistics.');
        }
        const data = await response.json();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) {
    return <div>Loading statistics...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <h2>URL Shortener Statistics</h2>
      <StatsTable stats={stats} />
    </div>
  );
}

export default StatsPage;