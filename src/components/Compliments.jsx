import { wedding } from "../data/wedding";
import { Flute, LotusFlower, PeacockFeather } from "./Ornaments";
import Reveal from "./Reveal";

// "With best compliments from" — a gold-ringed seal flanked by two feathers.
export default function Compliments() {
  const name = wedding.hosts.compliments;
  if (!name) return null;

  return (
    <section className="section compliments" id="compliments">
      <div className="container">
        <Reveal className="seal">
          <PeacockFeather className="seal__feather seal__feather--l" />
          <PeacockFeather className="seal__feather seal__feather--r" />
          <div className="seal__disc">
            <LotusFlower className="seal__lotus" />
            <p className="seal__lead">With Best Compliments From</p>
            <p className="seal__name">{name}</p>
            <Flute className="seal__flute" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
