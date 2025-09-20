import React, { useState } from 'react';

function ShortenForm({ onSubmit, isLoading }) {
  const [urls, setUrls] = useState([
    { longUrl: '', validity: '', shortcode: '' },
  ]);
  const [errors, setErrors] = useState({});

  const handleAddUrl = () => {
    if (urls.length < 5) {
      setUrls([...urls, { longUrl: '', validity: '', shortcode: '' }]);
    }
  };

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newUrls = [...urls];
    newUrls[index][name] = value;
    setUrls(newUrls);
  };

  const validate = () => {
    const newErrors = {};
    urls.forEach((item, index) => {
      if (!item.longUrl) {
        newErrors[`longUrl-${index}`] = 'URL is required.';
      } else if (!/^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/.test(item.longUrl)) {
        newErrors[`longUrl-${index}`] = 'Invalid URL format.';
      }
      if (item.validity && (!Number.isInteger(Number(item.validity)) || Number(item.validity) < 0)) {
        newErrors[`validity-${index}`] = 'Validity must be a non-negative integer.';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(urls);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="url-form">
      {urls.map((item, index) => (
        <div key={index} className="form-group">
          <h3>URL {index + 1}</h3>
          <label htmlFor={`longUrl-${index}`}>Original long URL</label>
          <input
            type="text"
            id={`longUrl-${index}`}
            name="longUrl"
            value={item.longUrl}
            onChange={(e) => handleChange(index, e)}
            placeholder="e.g., https://www.google.com"
          />
          {errors[`longUrl-${index}`] && <div className="error">{errors[`longUrl-${index}`]}</div>}
          <label htmlFor={`validity-${index}`}>Optional validity period (in minutes, defaults to 30)</label>
          <input
            type="number"
            id={`validity-${index}`}
            name="validity"
            value={item.validity}
            onChange={(e) => handleChange(index, e)}
            placeholder="e.g., 60"
          />
          {errors[`validity-${index}`] && <div className="error">{errors[`validity-${index}`]}</div>}
          <label htmlFor={`shortcode-${index}`}>Optional preferred shortcode</label>
          <input
            type="text"
            id={`shortcode-${index}`}
            name="shortcode"
            value={item.shortcode}
            onChange={(e) => handleChange(index, e)}
            placeholder="e.g., my-link-1"
          />
        </div>
      ))}
      {urls.length < 5 && (
        <button type="button" onClick={handleAddUrl}>
          Add another URL
        </button>
      )}
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Shortening...' : 'Shorten URL(s)'}
      </button>
    </form>
  );
}

export default ShortenForm;