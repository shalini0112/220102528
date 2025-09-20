import React from 'react';

function StatsTable({ stats }) {
  if (!stats || stats.length === 0) {
    return <p>No statistics available. Shorten some URLs first!</p>;
  }

  return (
    <table className="stats-table">
      <thead>
        <tr>
          <th>Shortened URL</th>
          <th>Original URL</th>
          <th>Expiry Date</th>
          <th>Total Clicks</th>
          <th>Click Details</th>
        </tr>
      </thead>
      <tbody>
        {stats.map((stat, index) => (
          <tr key={index}>
            <td>
              <a href={stat.shortUrl} target="_blank" rel="noopener noreferrer">
                {stat.shortUrl}
              </a>
            </td>
            <td>{stat.originalUrl}</td>
            <td>{stat.expiryDate ? new Date(stat.expiryDate).toLocaleString() : 'N/A'}</td>
            <td>{stat.clickCount}</td>
            <td>
              <ul>
                {stat.clicks && stat.clicks.map((click, i) => (
                  <li key={i}>
                    Timestamp: {new Date(click.timestamp).toLocaleString()}, Source: {click.source}, Location: {click.location}
                  </li>
                ))}
              </ul>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StatsTable;