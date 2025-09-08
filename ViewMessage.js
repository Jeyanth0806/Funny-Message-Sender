import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ViewMessage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`http://localhost:5000/api/message/${id}`)
      .then(res => res.json())
      .then(d => setData(d))
      .catch(() => setError('Could not load message.'));
  }, [id]);

  if (error) return <div style={{ color: 'red', textAlign: 'center', marginTop: 40 }}>{error}</div>;
  if (!data) return <div style={{ textAlign: 'center', marginTop: 40 }}>Loading...</div>;

  return (
    <div className="card">
      <h2>🎉 Your Friend Sent You a Message!</h2>
      <p style={{ fontSize: 20, marginBottom: 20 }}>{data.message}</p>
      {data.imageUrl && <img src={`http://localhost:5000${data.imageUrl}`} alt="Funny" />}
      <div style={{ marginTop: 32, textAlign: 'center' }}>
        <div style={{ color: '#FF7582', fontWeight: 700, marginBottom: 10, fontSize: 18 }}>Wanna share your message?</div>
        <button onClick={() => navigate('/')} style={{ background: '#FF7582', color: '#fff', fontWeight: 700 }}>
          Send Your Own Funny Message
        </button>
      </div>
    </div>
  );
}

export default ViewMessage;
