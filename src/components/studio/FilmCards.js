"use client";

import { useRef, useState } from "react";

/**
 * Vertical films we shot and edited, shown on their cover. Nothing downloads
 * until someone presses play; starting one film pauses the other.
 */
function Film({ film, onPlay, register }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = ref.current;
    onPlay(v);
    v.play();
  };

  return (
    <figure className={`fc-card${playing ? " is-playing" : ""}`}>
      <div className="fc-frame">
        <video
          ref={(el) => {
            ref.current = el;
            register(el);
          }}
          src={film.src}
          poster={film.poster}
          preload="none"
          playsInline
          controls={playing}
          onPlay={() => setPlaying(true)}
          onEnded={() => setPlaying(false)}
          aria-label={`${film.brand} client story film, shot and edited by Fastex Media`}
        />
        {!playing && (
          <button type="button" className="fc-play" onClick={play} aria-label={`Play the ${film.brand} film`}>
            <span aria-hidden="true">▶</span>
            <em>{film.duration}</em>
          </button>
        )}
      </div>
      <figcaption>
        <div className="fc-meta">
          {film.brand} · for {film.madeFor}
        </div>
        <div className="fc-title">
          {film.title[0]}
          <em className="ital">{film.title[1]}</em>
          {film.title[2]}
        </div>
        <div className="fc-speaker">{film.speaker}</div>
      </figcaption>
    </figure>
  );
}

export default function FilmCards({ films }) {
  const all = useRef(new Set());
  const register = (el) => el && all.current.add(el);
  const onPlay = (current) =>
    all.current.forEach((v) => {
      if (v !== current && !v.paused) v.pause();
    });

  return (
    <div className="fc-grid">
      {films.map((f) => (
        <Film key={f.slug} film={f} onPlay={onPlay} register={register} />
      ))}
    </div>
  );
}
