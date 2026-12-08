import { useState } from 'react';
import { SongCard } from '../components/SongCard';

export function Library({ songs, onAddSong, currentSong, onPlay }) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [genre, setGenre] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !artist.trim() || !genre.trim()) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    onAddSong({
      id: Date.now(),
      title: title.trim(),
      artist: artist.trim(),
      genre: genre.trim(),
    });

    setTitle('');
    setArtist('');
    setGenre('');
    setError('');
  };

  return (
    <div className="page">
      <h1>Mi Biblioteca</h1>

      <form onSubmit={handleSubmit} className="song-form">
        <h3>Agregar nueva canción</h3>
        {error && <p className="error">{error}</p>}
        <input
          type="text"
          placeholder="Título de la canción"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Artista"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
        />
        <input
          type="text"
          placeholder="Género (ej. Funk, Salsa, Rock)"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
        <button type="submit">Guardar en Biblioteca</button>
      </form>

      <div className="song-grid">
        {songs.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            onPlay={onPlay}
            isPlaying={currentSong?.id === song.id}
          />
        ))}
      </div>
    </div>
  );
}