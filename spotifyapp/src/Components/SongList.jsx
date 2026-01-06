import React from "react";

const SongList = ({ songs, setCurrentSongIndex }) => {
  return (
    <div className="song-list">
      {songs.map((song, index) => (
        <div
          key={index}
          className="song-item"
          onClick={() => setCurrentSongIndex(index)}
        >
          ///<img src={song.cover} alt={song.title} />
          <p>{song.title}</p>
        </div>
      ))}
    </div>
  );
};

export default SongList;