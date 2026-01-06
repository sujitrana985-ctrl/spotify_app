
/*import React, { useRef, useState, useEffect } from "react";
import {
  FaPlay,
  FaPause,
  FaStepBackward,
  FaStepForward,
  FaRandom,
  FaRedo,
  FaSpotify
} from "react-icons/fa";
import "./App.css";
import "./SpotifyLogo.css";

const sampleTrack = [
  {
    title: "Dhurandar Title Track",
    artist: "Hanumankind",
    cover: "/cover2.jpg",
    audio: "/song2.mp3",
    duration: 0,
  },
  {
    title: "Tere Haawale",
    artist: "Arijit Singh",
    cover: "/cover3.jpg",
    audio: "/TereHawale.mp3",
    duration: 0,
  },
  {
    title: "Dil Ka Jo Haal",
    artist: "Abhijeet Bhattacharya",
    cover: "/cover4.jpg",
    audio: "/DilKa.mp3",
    duration: 0,
  },
  {
    title: "Teri Yaadon Mein",
    artist: "KK and Shreya Ghosal",
    cover: "/cover5.jpg",
    audio: "/TY.mp3",
    duration: 0,
  },
  {
    title: "Tera Fitoor",
    artist: "Arijit Singh",
    cover: "/cover6.jpg",
    audio: "/TF.mp3",
    duration: 0,
  },
];

function formatTime(sec) {
  if (!sec || isNaN(sec)) return "0:00";
  const minutes = Math.floor(sec / 60);
  const seconds = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function App() {
  const audioRef = useRef(null);
  const [track, setTrack] = useState(sampleTrack);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seekHover, setSeekHover] = useState(null);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const currentTrack = track[trackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => setDuration(audio.duration);
    const onTime = () => setCurrentTime(audio.currentTime);

    const onEnded = () => {
      if (repeat) {
        audio.currentTime = 0;
        audio.play();
      } else {
        nextSong();
      }
    };

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, [trackIndex, repeat]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = currentTrack.audio;
    if (isPlaying) audio.play();
  }, [trackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) audio.play();
    else audio.pause();
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying((p) => !p);

  const onSeek = (e) => {
    const rect = e.target.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const newTime = ratio * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const nextSong = () => {
    if (shuffle) {
      setTrackIndex(Math.floor(Math.random() * track.length));
    } else {
      setTrackIndex((i) => (i + 1) % track.length);
    }
    setIsPlaying(true);
  };

  const prevSong = () => {
    setTrackIndex((i) => (i - 1 + track.length) % track.length);
    setIsPlaying(true);
  };

  return (
    <div className="app">

      <div
        className="bg"
        style={{ backgroundImage: `url(${currentTrack.cover})` }}
      />

      <div className="player-card">

        
        <div className="spotify-logo">
          <FaSpotify className="spotify-icon" />
          <span>Spotify</span>
        </div>

        <div className="header">RECOMMENDED FOR YOU</div>

        <div className="cover-and-meta">
          <div className="cover">
            <img src={currentTrack.cover} alt={currentTrack.title} />
          </div>

          <div className="meta">
            <h2 className="title">{currentTrack.title}</h2>
            <div className="artist">{currentTrack.artist}</div>

            <div className="progress-wrap">
              <div className="time-left">{formatTime(currentTime)}</div>

              <div
                className="progress-bar"
                onClick={onSeek}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = (e.clientX - rect.left) / rect.width;
                  setSeekHover(ratio * duration);
                }}
                onMouseLeave={() => setSeekHover(null)}
              >
                <div
                  className="progress"
                  style={{
                    width: `${(currentTime / (duration || 1)) * 100}%`,
                  }}
                />
              </div>

              <div className="time-right">{formatTime(duration)}</div>
            </div>

            <div className="controls">
              <button
                className={`icon-btn ${shuffle ? "active" : ""}`}
                onClick={() => setShuffle((s) => !s)}
              >
                <FaRandom />
              </button>

              <button className="icon-btn" onClick={prevSong}>
                <FaStepBackward />
              </button>

              <button className="play-btn" onClick={togglePlay}>
                {isPlaying ? <FaPause /> : <FaPlay />}
              </button>

              <button className="icon-btn" onClick={nextSong}>
                <FaStepForward />
              </button>

              <button
                className={`icon-btn ${repeat ? "active" : ""}`}
                onClick={() => setRepeat((r) => !r)}
              >
                <FaRedo />
              </button>
            </div>
          </div>
        </div>

        <div className="bottom">
          <div className="left-block">
            <div className="mini-cover">
              <img src={currentTrack.cover} alt="mini" />
            </div>
            <div className="song-info">
              <div className="song-title">{currentTrack.title}</div>
              <div className="song-artist">{currentTrack.artist}</div>
            </div>
          </div>

          <div className="lyrics-preview">
            <div className="lp-title">Lyrics preview</div>
            <div className="lp-snippet"></div>
          </div>
        </div>
      </div>

      <audio ref={audioRef} preload="metadata" />
    </div>
  );
}*/












/*import React, { useEffect, useRef, useState } from "react";
import "./App.css";


async function searchSongs(query) {
  if (!query) return [];
 // const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
   // query
  //)}&entity=song&limit=30`;
  //const res = await fetch(url);
  //const json = await res.json();
 // return json.results || [];
const API_KEY = "AIzaSyAIescgikCkx27hOz_DEucZtYbPko_xfvE";

async function searchSongs(query) {
  if (!query) return [];

  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=10&q=${encodeURIComponent(
    query + " song"
  )}&key=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  return data.items || [];
}
}


function Player({ song, onNext, onPrev }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.src = song ? song.previewUrl : "";
    audioRef.current.currentTime = 0;
    setProgress(0);
    setDuration(0);
    if (song) {
      
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false)); 
      }
    } else {
      setIsPlaying(false);
    }
  }, [song]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => {
      setProgress(a.duration ? a.currentTime / a.duration : 0);
      setDuration(a.duration || 0);
    };
    const onEnded = () => {
      setIsPlaying(false);
      onNext();
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnded);
    a.addEventListener("loadedmetadata", () => {
      setDuration(a.duration || 0);
    });
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("ended", onEnded);
    };
  }, [onNext]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      const p = audioRef.current.play();
      if (p !== undefined) {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }
  };

  const seekTo = (e) => {
    if (!audioRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, x / rect.width));
    audioRef.current.currentTime = pct * (audioRef.current.duration || 0);
    setProgress(pct);
  };

  const formatTime = (t) => {
    if (!t || !isFinite(t)) return "0:00";
    const s = Math.floor(t % 60)
      .toString()
      .padStart(2, "0");
    const m = Math.floor(t / 60);
    return `${m}:${s}`;
  };

  return (
    <div className="player-card">
      <audio ref={audioRef} />
      {song ? (
        <>
          <div className="player-left">
            <img
              src={song.artworkUrl100}
              alt="cover"
              className="player-artwork"
            />
            <div className="track-info">
              <div className="track-title">{song.trackName}</div>
              <div className="track-artist">{song.artistName}</div>
              <div className="track-album">{song.collectionName}</div>
            </div>
          </div>

          <div className="player-center">
            <div className="controls-row">
              <button className="icon-btn" onClick={onPrev} title="Previous">
                ⏮
              </button>
              <button className="play-btn" onClick={togglePlay} title="Play/Pause">
                {isPlaying ? "⏸" : "▶"}
              </button>
              <button className="icon-btn" onClick={onNext} title="Next">
                ⏭
              </button>
            </div>

            <div
              className="progress-bar"
              onClick={seekTo}
              role="progressbar"
              aria-valuenow={Math.round(progress * 100)}
            >
              <div
                className="progress-filled"
                style={{ width: `${progress * 100}%` }}
              />
            </div>

            <div className="time-row">
              <span>{formatTime((audioRef.current?.currentTime) || 0)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="player-right">
            <div className="volume-row">
              <label className="volume-label">🔊</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
              />
            </div>
            <a
              href={song.trackViewUrl}
              target="_blank"
              rel="noreferrer"
              className="open-link"
            >
              Open in iTunes ↗
            </a>
          </div>
        </>
      ) : (
        <div className="no-song">Search for songs,podcast amd more</div>
      )}
    </div>
  );
}


function SongList({ songs, onSelect, currentIndex }) {
  if (!songs || songs.length === 0) {
    return <div className="songlist-empty">No results</div>;
  }

  return (
    <div className="song-list">
      {songs.map((s, idx) => (
        <div
          key={s.trackId || idx}
          className={`song-item ${currentIndex === idx ? "active" : ""}`}
          onClick={() => onSelect(idx)}
        >
          <img src={s.artworkUrl60} alt="art" />
          <div className="song-meta">
            <div className="song-title">{s.trackName}</div>
            <div className="song-sub">
              {s.artistName} • {s.collectionName}
            </div>
          </div>
          <div className="song-duration">
            {Math.floor((s.trackTimeMillis || 0) / 60000)}:
            {Math.floor(((s.trackTimeMillis || 0) % 60000) / 1000)
              .toString()
              .padStart(2, "0")}
          </div>
        </div>
      ))}
    </div>
  );
}


export default function App() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    
    if (searchInputRef.current) searchInputRef.current.focus();
  }, []);

  const doSearch = async (q) => {
    const term = q ?? query;
    if (!term || term.trim().length === 0) {
      setSongs([]);
      setCurrentIndex(null);
      return;
    }
    setLoading(true);
    try {
      const res = await searchSongs(term);
      setSongs(res);
      setCurrentIndex(res.length > 0 ? 0 : null); 
    } catch (err) {
      console.error(err);
      setSongs([]);
      setCurrentIndex(null);
    } finally {
      setLoading(false);
    }
  };

  const selectIndex = (idx) => {
    setCurrentIndex(idx);
  };

  const nextSong = () => {
    if (!songs || songs.length === 0) return;
    setCurrentIndex((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % songs.length;
    });
  };

  const prevSong = () => {
    if (!songs || songs.length === 0) return;
    setCurrentIndex((prev) => {
      if (prev === null) return 0;
      return (prev - 1 + songs.length) % songs.length;
    });
  };

  const onKeySearch = (e) => {
    if (e.key === "Enter") doSearch();
  };

  return (
    <div className="app-root">
      <header className="topbar">
        <h1 className="brand">🎧 Spotify App</h1>

        <div className="search-area">
          <input
            ref={searchInputRef}
            className="search-input"
            placeholder="Search artist / song / album..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeySearch}
          />
          <button className="search-btn" onClick={() => doSearch()}>
            Search
          </button>
        </div>
      </header>

      <main className="main-content">
        <section className="left-panel">
          <h2 className="section-title">Results</h2>
          {loading ? <div className="loading">Searching...</div> : null}
          <SongList
            songs={songs}
            onSelect={selectIndex}
            currentIndex={currentIndex}
          />
        </section>

        <section className="right-panel">
          <h2 className="section-title">Now Playing</h2>
          <Player
            song={songs[currentIndex] || null}
            onNext={nextSong}
            onPrev={prevSong}
          />
        </section>
      </main>

      <footer className="footer-note">
        Tip: iTunes preview hata sakta hai kuch regions mein. Full songs ke liye streaming APIs required.
      </footer>
    </div>
  );
}*/












import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const API_KEY = "AIzaSyAIescgikCkx27hOz_DEucZtYbPko_xfvE";


async function searchSongs(query) {
  if (!query) return [];

  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=10&q=${encodeURIComponent(
    query + " song"
  )}&key=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  return data.items || [];
}


function Player({ videoId, onNext }) {
  const playerRef = useRef(null);

  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);

      window.onYouTubeIframeAPIReady = createPlayer;
    } else {
      createPlayer();
    }

    function createPlayer() {
      if (playerRef.current) {
        playerRef.current.loadVideoById(videoId);
        return;
      }

      playerRef.current = new window.YT.Player("yt-player", {
        height: "240",
        width: "100%",
        videoId,
        playerVars: {
          autoplay: 1,
        },
        events: {
          onReady: (e) => e.target.playVideo(),
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.ENDED) {
              onNext();
            }
          },
        },
      });
    }
  }, [videoId, onNext]);

  return <div id="yt-player"></div>;
}


export default function App() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const doSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    const result = await searchSongs(query);
    setSongs(result);
    setCurrentIndex(0);
    setLoading(false);
  };

  const nextSong = () => {
    if (!songs.length) return;
    setCurrentIndex((prev) => (prev + 1) % songs.length);
  };

  const prevSong = () => {
    if (!songs.length) return;
    setCurrentIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
  };

  const currentVideo = songs[currentIndex];

  return (
    <div className="app-root">
      <h1>🎧 YouTube Music Player</h1>

      <div className="search-box">
        <input
          placeholder="Search song..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && doSearch()}
        />
        <button onClick={doSearch}>Search</button>
      </div>

      {loading && <p>Searching...</p>}

      {currentVideo && (
        <>
          <h3>{currentVideo.snippet.title}</h3>

          <Player
            videoId={currentVideo.id.videoId}
            onNext={nextSong}
          />

          <div className="controls">
            <button onClick={prevSong}>⏮ Prev</button>
            <button onClick={nextSong}>⏭ Next</button>
          </div>
        </>
      )}

      <div className="song-list">
        {songs.map((s, i) => (
          <div
            key={s.id.videoId}
            className={`song-item ${
              i === currentIndex ? "active" : ""
            }`}
            onClick={() => setCurrentIndex(i)}
          >
            <img
              src={s.snippet.thumbnails.default.url}
              alt=""
            />
            <span>{s.snippet.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
