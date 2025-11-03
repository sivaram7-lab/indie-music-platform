import React, { useState } from 'react';
import './Upload.css';
import TrackCard from '../components/TrackCard';

function Upload({ onTrackClick }) {
    const [file, setFile] = useState(null);
    const [artist, setArtist] = useState('');
    const [genre, setGenre] = useState('');
    const [description, setDescription] = useState('');
    const [uploadedTrack, setUploadedTrack] = useState(null);
    const [error, setError] = useState(false);
    const [uploads, setUploads] = useState([]);

    const handleUpload = (e) => {
        const selected = e.target.files[0];
        if (selected && selected.type.startsWith('audio/')) {
            setFile(selected);
            setError(false);
        } else {
            setFile(null);
            setError(true);
        }
    };

    const handleSubmit = () => {
        if (!file || !artist || !genre || !description) {
            alert('Please fill in all fields and select a valid audio file');
            return;
        }

        let url = '';
        try {
            if (file instanceof File) {
                url = URL.createObjectURL(file);
            }
        } catch (err) {
            console.error('Failed to create object URL:', err);
            setError(true);
            return;
        }

        const trackData = {
            id: Date.now(), // temporary ID
            name: file.name,
            artist,
            genre,
            description,
            url,
        };

        setUploadedTrack(trackData);
        setUploads(prev => [trackData, ...prev]);
        setFile(null);
        setArtist('');
        setGenre('');
        setDescription('');
    };

    return (
        <div className="upload-page">
            <h2>📤 Upload Your Song</h2>
            <div className="upload-box">
                <input type="file" accept="audio/*" onChange={handleUpload} />
                <input
                    type="text"
                    placeholder="Artist Name"
                    value={artist}
                    onChange={(e) => setArtist(e.target.value)}
                />
                <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                    <option value="">Select Genre</option>
                    <option value="Indie">Indie</option>
                    <option value="Pop">Pop</option>
                    <option value="Zag">Zag</option>
                    <option value="Hip-Hop">Hip-Hop</option>
                    <option value="Electronic">Electronic</option>
                </select>
                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button onClick={handleSubmit}>Upload</button>
                {error && <p style={{ color: 'red' }}>⚠️ Invalid audio file</p>}
            </div>

            {uploadedTrack && (
                <div className="preview-box">
                    <h3>🎧 {uploadedTrack.name}</h3>
                    <p><strong>Artist:</strong> {uploadedTrack.artist}</p>
                    <p><strong>Genre:</strong> {uploadedTrack.genre}</p>
                    <p><strong>Description:</strong> {uploadedTrack.description}</p>
                    <audio controls src={uploadedTrack.url} />
                </div>
            )}

            {uploads.length > 0 && (
                <div className="your-uploads">
                    <h3>🎶 Your Uploads</h3>
                    <div className="track-list">
                        {uploads.map(track => (
                            <TrackCard key={track.id} track={track} onClick={onTrackClick} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Upload;
