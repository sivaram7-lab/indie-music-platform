import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TrackCard from '../components/TrackCard';

function Home({ onTrackClick }) {
    const [tracks, setTracks] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5050/audius/trending')
            .then(res => setTracks(res.data))
            .catch(err => console.error('Trending fetch error:', err));
    }, []);

    return (
        <div className="home-container">
            <h2>🎧 Trending Songs</h2>
            <div className="track-list">
                {tracks.map(track => (
                    <TrackCard key={track.id} track={track} onClick={onTrackClick} />
                ))}
            </div>
        </div>
    );
}

export default Home;
