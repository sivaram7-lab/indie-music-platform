import React, { useEffect, useRef, useState } from 'react';
import './PlayerBar.css';

function PlayerBar({ track }) {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (track && audioRef.current) {
            setError(false);
            audioRef.current.load();
            audioRef.current.play()
                .then(() => setIsPlaying(true))
                .catch(() => {
                    console.error('Playback failed:', track);
                    setError(true);
                    setIsPlaying(false);
                });
        }
    }, [track]);

    const togglePlayPause = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleNext = () => {
        alert('⏭️ Next track logic coming soon!');
    };

    const handleShuffle = () => {
        alert('🔀 Shuffle logic coming soon!');
    };

    if (!track || (!track.id && !track.url)) return null;

    const streamUrl = track.url
        ? track.url
        : `https://discoveryprovider.audius.co/v1/tracks/${track.id}/stream?app_name=indiestream`;

    const artwork = track.artwork?.['150x150'] || '/default-art.png';
    const title = track.title || track.name || 'Untitled';
    const artist = track.user?.name || track.artist || 'Unknown Artist';

    return (
        <div className="player-bar">
            <img src={artwork} alt="artwork" className="player-art" />
            <div className="track-info">
                <h4>{title}</h4>
                <p>{artist}</p>
            </div>
            <div className="controls">
                <button onClick={handleShuffle}>🔀</button>
                <button onClick={togglePlayPause}>{isPlaying ? '⏸️' : '▶️'}</button>
                <button onClick={handleNext}>⏭️</button>
            </div>
            <audio
                ref={audioRef}
                src={streamUrl}
                preload="none"
                type="audio/mpeg"
                onError={() => {
                    console.error('Audio failed to load:', streamUrl);
                    setError(true);
                }}
            />
            {error && <p className="error-msg">⚠️ Failed to load audio</p>}
        </div>
    );
}

export default PlayerBar;
