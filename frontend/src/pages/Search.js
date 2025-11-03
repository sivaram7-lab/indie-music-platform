import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TrackCard from '../components/TrackCard';
import './Search.css';

function Search({ onTrackClick }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [topTracks, setTopTracks] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5050/audius/trending')
            .then(res => setTopTracks(res.data))
            .catch(err => console.error('Trending fetch error:', err));
    }, []);

    const handleSearch = () => {
        if (!query.trim()) return;
        axios.get(`http://localhost:5050/audius/search?q=${query}`)
            .then(res => setResults(res.data))
            .catch(err => console.error('Search error:', err));
    };

    return (
        <div className="search-page">
            <h2>Search your Favourite Songs</h2>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Type a song or artist..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button onClick={handleSearch}>Search</button>
            </div>

            {results.length > 0 ? (
                <div className="search-results">
                    <h3>Results for: <em>{query}</em></h3>
                    <div className="track-list">
                        {results.map(track => (
                            <TrackCard key={track.id} track={track} onClick={onTrackClick} />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="top-searches">
                    <h3>🔥 Top Searches</h3>
                    <div className="track-list">
                        {topTracks.slice(0, 10).map(track => (
                            <TrackCard key={track.id} track={track} onClick={onTrackClick} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Search;
