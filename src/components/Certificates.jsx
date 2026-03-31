import { CERTS } from '../data';
import useReveal from '../hooks/useReveal';

export default function Certificates() {
  useReveal();

  return (
    <section id="certificates" className="sec">
      <p className="sec-lbl">Credentials</p>
      <h2 className="sec-h2">Certifi<span>cations</span></h2>

      <div className="certs-g">
        {CERTS.map((c, i) => (
          <div key={c.name} className={`cert rev d${Math.min((i % 4) + 1, 4)}`}>
            <div
              className="cert-ico"
              style={{ background: `${c.bg}18`, color: c.bg }}
            >
              {c.issuer[0]}
            </div>
            <div>
              <div className="cert-n">{c.name}</div>
              <div className="cert-i">{c.issuer}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
