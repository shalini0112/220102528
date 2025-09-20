import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function RedirectPage() {
  const { shortcode } = useParams();
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const redirect = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/${shortcode}`);
        if (!response.ok) {
          throw new Error('Shortened URL not found or expired.');
        }
        const data = await response.json();
        window.location.href = data.longUrl;
      } catch (err) {
        setError(err.message);
      }
    };

    if (shortcode) {
      redirect();
    }
  }, [shortcode, navigate]);

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return <div>Redirecting...</div>;
}

export default RedirectPage;