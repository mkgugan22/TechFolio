import { PROJECTS } from '../data';
import useReveal from '../hooks/useReveal';

export default function Projects() {
  useReveal();

  return (
    <section id="projects" className="sec">
      <p className="sec-lbl">What I've Built</p>
      <h2 className="sec-h2">Featured <span>Projects</span></h2>

      <div className="proj-g">
        {PROJECTS.map((p, i) => (
          <div
            key={p.name}
            className={`proj rev d${Math.min((i % 3) + 1, 3)}`}
            style={{ '--c': p.color }}
          >
            <div className="proj-name">{p.name}</div>
            <p className="proj-desc">{p.desc}</p>

            <div className="proj-tags">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="ptag"
                  style={{
                    background: `${p.color}14`,
                    borderColor: `${p.color}40`,
                    color: p.color,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <a href={p.link} target="_blank" rel="noopener noreferrer" className="proj-link">
              View Source
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
