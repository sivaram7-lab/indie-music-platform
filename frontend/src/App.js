import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PlayerBar from './components/PlayerBar';
import Home from './pages/Home';
import Search from './pages/Search';
import Playlists from './pages/Playlists';
import Upload from './pages/Upload';
import Auth from './pages/Auth';
import './App.css';

function App() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [recentTracks, setRecentTracks] = useState([]);

  const handleTrackClick = (track) => {
    setCurrentTrack(track);
    setRecentTracks(prev => {
      const updated = [track, ...prev.filter(t => t.id !== track.id)];
      return updated.slice(0, 10); // keep last 10
    });
  };

  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home onTrackClick={handleTrackClick} />} />
          <Route path="/search" element={<Search onTrackClick={handleTrackClick} />} />
          <Route path="/playlists" element={<Playlists recentTracks={recentTracks} />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
        <PlayerBar track={currentTrack} />
      </div>
    </Router>
  );
}

export default App;
