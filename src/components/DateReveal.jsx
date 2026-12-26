import { wedding } from "../data/wedding";
import { PeacockFeather } from "./Ornaments";

const COUNT = 13;
const SPREAD = 76; // degrees either side of upright when fully fanned
const MID = (COUNT - 1) / 2;
const FEATHERS = Array.from({ length: COUNT }, (_, i) => {
  const t = (i - MID) / MID; // -1 … 1
  return { i, angle: Math.round(t * SPREAD * 10) / 10, dist: Math.abs(i - MID) };
});

/**
 * Peacock fan date reveal: a bundle of feathers held by a gold bangle.
 * Tapping slips the bangle off, the feathers fan out like a peacock's tail,
 * and the date appears in the medallion at its heart.
 */
export default function DateReveal({ revealed, onReveal }) {
  const [month, year] = wedding.monthYear;

  return (
    <div className={`fan${revealed ? " is-open" : ""}`}>
      <button
        type="button"
        className="fan__stage"
        onClick={onReveal}
        disabled={revealed}
        aria-expanded={revealed}
        aria-label={revealed ? wedding.dateLong : "Unfold the peacock fan to reveal the wedding date"}
      >
        <span className="fan__halo" aria-hidden="true" />
        <span className="fan__feathers" aria-hidden="true">
          {FEATHERS.map((f) => (
            <PeacockFeather
              key={f.i}
              className="fan__feather"
              style={{ "--a": `${f.angle}deg`, "--dist": f.dist, zIndex: 20 - Math.round(f.dist) }}
            />
          ))}
        </span>

        <span className="fan__medallion" aria-hidden={!revealed}>
          <span className="fan__ink fan__ink--1">Auspicious Day</span>
          <span className="fan__ink fan__ink--2 fan__weekday">{wedding.weekday}</span>
          <span className="fan__ink fan__ink--2 fan__day">{wedding.day}</span>
          <span className="fan__ink fan__ink--3 fan__month">
            {month} {year}
          </span>
        </span>

        <span className="fan__bangle" aria-hidden="true">
          <span className="fan__gem" />
          <span className="fan__ping" />
        </span>
      </button>

      <p className="fan__ml" aria-hidden={!revealed}>
        {wedding.keralaDate}
      </p>
      <p className="fan__hint" aria-hidden={revealed}>
        Touch the feathers
      </p>
    </div>
  );
}
