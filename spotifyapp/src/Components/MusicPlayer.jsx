/*import { useRef, useState, useEffect } from "react";
import { FaBackward, FaForward, FaPlay, FaPause } from "react-icons/fa";

const MusicPlayer = ({ songs, currentSongIndex, setCurrentSongIndex }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // ---------------------------- PLAY / PAUSE CONTROL ----------------------------
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSongIndex]);

  // ---------------------------- TIME UPDATE ----------------------------
  const handleTimeUpdate = () => {
    const duration = audioRef.current.duration;
    const current = audioRef.current.currentTime;
    setProgress((current / duration) * 100);
  };

  // ---------------------------- SLIDER CONTROL ----------------------------
  const handleProgressChange = (e) => {
    const value = e.target.value;
    const duration = audioRef.current.duration;
    audioRef.current.currentTime = (value / 100) * duration;
    setProgress(value);
  };

  // ---------------------------- NEXT SONG ----------------------------
  const handleNext = () => {
    setCurrentSongIndex((prev) =>
      prev + 1 < songs.length ? prev + 1 : 0
    );
    setIsPlaying(true);
  };

  // ---------------------------- PREVIOUS SONG ----------------------------
  const handlePrev = () => {
    setCurrentSongIndex((prev) =>
      prev - 1 >= 0 ? prev - 1 : songs.length - 1
    );
    setIsPlaying(true);
  };

  return (
    <div className="player-container">
      <h2>{songs[currentSongIndex].title}</h2>

      <audio
        ref={audioRef}
        src={songs[currentSongIndex].url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="controls">
        <button onClick={handlePrev}>
          <FaBackward />
        </button>

        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>

        <button onClick={handleNext}>
          <FaForward />
        </button>
      </div>

      <input
        type="range"
        value={progress}
        onChange={handleProgressChange}
        step="1"
        min="0"
        max="100"
      />
    </div>
  );
};

export default MusicPlayer;*/


        