export function SongCard({ song, onPlay, isPlaying }) {
  return (
    <div className={`song-card ${isPlaying ? 'playing' : ''}`}>
      <div>
        <h4>{song.title}</h4>
        <p>{song.artist} • <small>{song.genre}</small></p>
      </div>
      <button onClick={() => onPlay(song)}>
        {isPlaying ? '⏸ Pausar' : '▶ Reproducir'}
      </button>
    </div>
  );
}