import { wedding } from "../data/wedding";
import { Flute, LotusFlower, Waves } from "./Ornaments";

export default function Footer() {
  const { hosts, footer } = wedding;
  return (
    <footer className="footer">
      <Waves className="waves--edge waves--top waves--footer" />
      <div className="container footer__inner">
        <LotusFlower className="footer__lotus" />
        <p className="footer__names">
          {wedding.bride.name} <span>&amp;</span> {wedding.groom.name}
        </p>
        <p className="footer__ml">{footer.welcome}</p>

        <div className="footer__cols">
          <div className="footer__col">
            <h3 className="footer__head">With love</h3>
            <p className="footer__hosts">{hosts.names}</p>
            <p className="footer__home">{hosts.home}</p>
          </div>
          {hosts.phones?.length > 0 && (
            <div className="footer__col">
              <h3 className="footer__head">Reach us</h3>
              <ul className="footer__phones">
                {hosts.phones.map((n) => (
                  <li key={n}>
                    <a href={`tel:+91${n}`}>{n.replace(/(\d{5})(\d{5})/, "$1 $2")}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>


        <Flute className="footer__flute" />
        {footer.quote && <p className="footer__quote">“{footer.quote}”</p>}
      </div>
    </footer>
  );
}
