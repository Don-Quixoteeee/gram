// Next.js Generate Page (AI Image Generation)

import React, { useState } from 'react';

export default function GeneratePage() {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [published, setPublished] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [success, setSuccess] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setImageUrl('');
    setPublished(false);
    setSuccess('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate image');
      setImageUrl(data.imageUrl);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    setPublishing(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl, prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to publish image');
      setPublished(true);
      setSuccess('Image published!');
    } catch (e) {
      setError(e.message);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
      <h1>Generate AI Image</h1>
      <textarea
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
        rows={3}
        style={{ width: '100%', marginBottom: 12 }}
        placeholder="Describe your image prompt..."
        disabled={loading || publishing}
      />
      <br />
      <button onClick={handleGenerate} disabled={loading || !prompt.trim()}>
        {loading ? 'Generating...' : 'Generate'}
      </button>
      {error && <div style={{ color: 'red', marginTop: 12 }}>{error}</div>}
      {imageUrl && (
        <div style={{ marginTop: 24 }}>
          <img src={imageUrl} alt={prompt} style={{ width: 320, borderRadius: 8 }} />
          <div style={{ marginTop: 8, fontWeight: 500 }}>{prompt}</div>
          {!published && (
            <button onClick={handlePublish} disabled={publishing} style={{ marginTop: 12 }}>
              {publishing ? 'Publishing...' : 'Publish'}
            </button>
          )}
          {success && <div style={{ color: 'green', marginTop: 8 }}>{success}</div>}
        </div>
      )}
    </div>
  );
}
