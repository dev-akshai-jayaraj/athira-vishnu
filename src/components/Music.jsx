import { useEffect, useRef, useState } from "react";
import { wedding } from "../data/wedding";
import { hasMusic, initMusic, subscribe, subscribeAvailable, toggle } from "../lib/music";

// Floating peacock-blue play/pause control + the (invisible) YouTube player host.
export default function Music({ visible }) {
  const host = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    initMusic(host.current);
    const offPlay = subscribe(setPlaying);
    const offAvail = subscribeAvailable(setAvailable);
    return () => {
      offPlay();
      offAvail();
    };
  }, []);

  if (!hasMusic) return null;

  return (
    <>
      <div className="yt-host" aria-hidden="true">
        <div ref={host} />
      </div>

      <button
        type="button"
        className={`music-btn${playing ? " is-playing" : ""}${visible && available ? " is-visible" : ""}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause music" : "Play music"}
        title={wedding.music.title}
        tabIndex={visible && available ? 0 : -1}
      >
        <svg className="music-btn__flute" viewBox="0 0 220 52" aria-hidden="true">
          <use href="#flute" />
        </svg>
        <span className="music-btn__bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </>
  );
}
