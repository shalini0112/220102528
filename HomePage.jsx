import React, { useState } from 'react';
import ShortenForm from '../components/ShortenForm';

function HomePage() {
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleShorten = async (urlsToShorten) => {
    setIsLoading(true);
    setError(null);
    setResults([]);

    const newResults = [];
    const newErrors = [];

    await Promise.all(urlsToShorten.map(async (item) => {
      try {
        const response = await fetch('http://localhost:3000/api/shorten', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(item),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to shorten URL.');
        }

        const data = await response.json();
        newResults.push({ originalUrl: item.longUrl, shortUrl: data.shortUrl, expiryDate: data.expiryDate });
      } catch (err) {
        newErrors.push(`${item.longUrl}: ${err.message}`);
      }
    }));

    if (newErrors.length > 0) {
      setError(newErrors.join('\n'));
    }
    setResults(newResults);
    setIsLoading(false);
  };

  return (
    <div>
      <h2>URL Shortener Page</h2>
      <ShortenForm onSubmit={handleShorten} isLoading={isLoading} />
      {error && <div className="error">{error}</div>}
      {results.length > 0 && (
        <div className="results">
          <h3>Successfully Shortened!</h3>
          <ul>
            {results.map((result, index) => (
              <li key={index}>
                <p>Original URL: {result.originalUrl}</p>
                <p>Shortened URL: <a href={result.shortUrl} target="_blank" rel="noopener noreferrer">{result.shortUrl}</a></p>
                {result.expiryDate && <p>Expires: {new Date(result.expiryDate).toLocaleString()}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default HomePage;