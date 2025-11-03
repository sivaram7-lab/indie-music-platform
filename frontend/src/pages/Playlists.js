import React from 'react';
import TrackCard from '../components/TrackCard';

function Playlists({ recentTracks }) {
    return (
        <div>
            <h2>🕒 Recently Played</h2>
            {recentTracks.length === 0 ? (
                <p>No recent tracks yet. Start listening!</p>
            ) : (
                <div className="track-list">
                    {recentTracks.map(track => (
                        <TrackCard key={track.id} track={track} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Playlists;
