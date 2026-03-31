import { SKILLS } from '../data';
import useReveal from '../hooks/useReveal';

export default function Skills() {
  useReveal();

  return (
    <section id="skills" className="sec">
      <p className="sec-lbl">What I Know</p>
      <h2 className="sec-h2">Technical <span>Skills</span></h2>

      <div className="skills-g">
        {SKILLS.map((c, i) => (
          <div key={c.cat} className={`sk-cat rev d${Math.min(i + 1, 4)}`}>
            <div className="sk-cat-n">{c.cat}</div>
            {c.items.map((it) => (
              <div key={it} className="sk-item">
                <span className="sk-dot" />
                {it}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
