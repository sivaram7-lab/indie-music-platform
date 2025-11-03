import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TrackCard from '../components/TrackCard';
import './Profile.css';

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) return;

        axios.get('http://localhost:5000/user/me', {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => setUser(res.data))
            .catch((err) => console.error('User fetch error:', err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>;
    if (!user) return <p>Please log in to see your songs.</p>;

    return (
        <div className="profile-container">
            <h2>🎧 Welcome, {user.username}</h2>
            <h3>Your Uploaded Songs</h3>
            {user.uploads.length === 0 ? (
                <p>No songs uploaded yet.</p>
            ) : (
                <div className="track-list">
                    {user.uploads.map((track) => (
                        <TrackCard key={track._id} track={track} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Profile;
