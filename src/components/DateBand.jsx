import { useState } from "react";
import { wedding } from "../data/wedding";
import useCountdown from "../hooks/useCountdown";
import { downloadIcs, googleCalendarUrl } from "../lib/calendar";
import DateReveal from "./DateReveal";
import { Waves } from "./Ornaments";
import Reveal from "./Reveal";

const pad = (n) => String(n).padStart(2, "0");
const R = 42;
const C = 2 * Math.PI * R;

// One countdown unit drawn as a gold ring that empties as time passes.
function Ring({ value, max, label }) {
  const frac = Math.max(0, Math.min(1, value / max));
  return (
    <div className="ring">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="ring__track" cx="50" cy="50" r={R} />
        <circle
          className="ring__arc"
          cx="50"
          cy="50"
          r={R}
          strokeDasharray={C}
          strokeDashoffset={C * (1 - frac)}
        />
      </svg>
      <span className="ring__value">{label === "Days" ? value : pad(value)}</span>
      <small className="ring__label">{label}</small>
    </div>
  );
}

export default function DateBand() {
  const c = useCountdown(wedding.event.startISO);
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="date-band" id="date">
      <Waves className="waves--edge waves--top" />
      <span className="date-band__stars" aria-hidden="true" />
      <span className="date-band__moon" aria-hidden="true" />

      <Reveal className="container date-band__inner">
        <p className="date-band__eyebrow">
          <span className="date-band__kicker">Mark your calendar</span>
          Save the Date
        </p>

        <DateReveal revealed={revealed} onReveal={() => setRevealed(true)} />

        <div className={`after-reveal${revealed ? " is-shown" : ""}`} aria-hidden={!revealed}>
          <div className="after-reveal__inner">
            {c.done ? (
              <p className="countdown is-done">Today we celebrate — thank you for your blessings.</p>
            ) : (
              <div className="countdown" role="timer" aria-label={`${c.days} days ${c.hours} hours ${c.mins} minutes to go`}>
                <Ring value={c.days} max={60} label="Days" />
                <Ring value={c.hours} max={24} label="Hours" />
                <Ring value={c.mins} max={60} label="Minutes" />
                <Ring value={c.secs} max={60} label="Seconds" />
              </div>
            )}

            <div className="cal-actions">
              <a
                className="btn btn--ghost-light"
                href={googleCalendarUrl(wedding.event)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={revealed ? 0 : -1}
              >
                Add to Google Calendar
              </a>
              <button
                className="btn btn--ghost-light"
                type="button"
                onClick={() => downloadIcs(wedding.event)}
                tabIndex={revealed ? 0 : -1}
              >
                Download .ics
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Waves className="waves--edge waves--bottom" />
    </section>
  );
}
