import React, { useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [shareLink, setShareLink] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('message', message);
    if (image) formData.append('image', image);
    const res = await fetch('http://localhost:5000/api/share', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    setShareLink(window.location.origin + data.link);
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>😂 Share a Funny Message!</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Write your message or note..."
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={4}
          required
        />
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {imagePreview && (
          <div style={{ margin: '10px 0' }}>
            <img src={imagePreview} alt="Preview" />
          </div>
        )}
        <button type="submit" disabled={loading}>
          {loading ? 'Sharing...' : 'Share'}
        </button>
      </form>
      {shareLink && (
        <div style={{ marginTop: 20 }}>
          <strong>Share this link with your friend:</strong>
          <div>
            <a href={shareLink} target="_blank" rel="noopener noreferrer">{shareLink}</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
