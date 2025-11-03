import React from 'react';
import './TrackCard.css';

function TrackCard({ track, onClick }) {
  if (!track || !track.id) return null;

  const artwork = track.artwork?.['150x150'] || '/default-art.png';
  const title = track.title || track.name || 'Untitled';

  return (
    <div className="track-card" onClick={() => onClick?.(track)}>
      <img src={artwork} alt="artwork" className="track-art" />
      <h4 className="track-title">
        {title.length > 30 ? title.slice(0, 28) + '…' : title}
      </h4>
    </div>
  );
}

export default TrackCard;
