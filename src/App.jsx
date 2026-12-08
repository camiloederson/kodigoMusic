import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Library } from './pages/Library';
import './App.css';

const INITIAL_SONGS = [
  { id: 1, title: 'Superstition', artist: 'Stevie Wonder', genre: 'Funk' },
  { id: 2, title: 'Vivir Mi Vida', artist: 'Marc Anthony', genre: 'Salsa' },
  { id: 3, title: 'Get Lucky', artist: 'Daft Punk', genre: 'Electronic' },
];

export default function App() {
  const [songs, setSongs] = useState(INITIAL_SONGS);
  const [currentSong, setCurrentSong] = useState(null);

  const handlePlay = (song) => {
    setCurrentSong((prev) => (prev?.id === song.id ? null : song));
  };

  const handleAddSong = (newSong) => {
    setSongs([newSong, ...songs]);
  };

  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<Home songs={songs} currentSong={currentSong} onPlay={handlePlay} />}
          />
          <Route
            path="/biblioteca"
            element={
              <Library
                songs={songs}
                onAddSong={handleAddSong}
                currentSong={currentSong}
                onPlay={handlePlay}
              />
            }
          />
        </Routes>
      </main>

      {currentSong && (
        <footer className="player-bar">
          <span>🎶 Reproduciendo: <strong>{currentSong.title}</strong> - {currentSong.artist}</span>
          <button onClick={() => setCurrentSong(null)}>Detener</button>
        </footer>
      )}
    </BrowserRouter>
  );
}