// Next.js Feed Page (Published Images)

import React, { useEffect, useState } from 'react';

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleString();
}

export default function FeedPage() {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [heartsUpdating, setHeartsUpdating] = useState({});

  const fetchFeed = async (pageNum = 1) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/feed?page=${pageNum}`);
      if (!res.ok) throw new Error('Failed to fetch feed');
      const data = await res.json();
      setImages(data.images);
      setPage(data.page);
      setTotalPages(data.totalPages);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed(1);
  }, []);

  const handleHeart = async (id, currentHearts) => {
    setHeartsUpdating((h) => ({ ...h, [id]: true }));
    // Optimistic UI update
    setImages((imgs) => imgs.map(img => img.id === id ? { ...img, hearts: img.hearts + 1 } : img));
    try {
      const res = await fetch('/api/feed', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, hearts: currentHearts + 1 })
      });
      if (!res.ok) throw new Error('Failed to update hearts');
      // Optionally update with returned object
    } catch (e) {
      setError(e.message);
      // Rollback UI
      setImages((imgs) => imgs.map(img => img.id === id ? { ...img, hearts: currentHearts } : img));
    } finally {
      setHeartsUpdating((h) => ({ ...h, [id]: false }));
    }
  };

  const handlePage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    fetchFeed(newPage);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
      <h1>Feed</h1>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {images.map(img => (
              <div key={img.id} style={{ border: '1px solid #ccc', borderRadius: 8, padding: 12, background: '#fff' }}>
                <img src={img.imageUrl} alt={img.prompt} style={{ width: '100%', borderRadius: 4 }} />
                <div style={{ marginTop: 8, fontWeight: 500 }}>{img.prompt}</div>
                <div style={{ fontSize: 12, color: '#888' }}>Created: {formatDate(img.createdAt)}</div>
                <button
                  onClick={() => handleHeart(img.id, img.hearts)}
                  disabled={heartsUpdating[img.id]}
                  style={{ marginTop: 8, background: '#ffefef', border: 'none', borderRadius: 4, padding: '4px 12px', cursor: 'pointer' }}
                >
                  ❤️ {img.hearts}
                </button>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 8 }}>
            <button onClick={() => handlePage(page - 1)} disabled={page <= 1}>Prev</button>
            <span>Page {page} of {totalPages}</span>
            <button onClick={() => handlePage(page + 1)} disabled={page >= totalPages}>Next</button>
          </div>
        </>
      )}
    </div>
  );
}
