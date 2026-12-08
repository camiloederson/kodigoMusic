import { SongCard } from '../components/SongCard';

export function Home({ songs, currentSong, onPlay }) {
  return (
    <div className="page">
      <h1>Explorar Música</h1>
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