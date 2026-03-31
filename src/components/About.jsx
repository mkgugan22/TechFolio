import useReveal from '../hooks/useReveal';

const STATS = [
  { n: '8.41', l: 'CGPA' },
  { n: '6+',   l: 'Projects' },
  { n: '7+',   l: 'Certifications' },
  { n: '2+',   l: 'Years Coding' },
];

const TIMELINE = [
  { label: 'Software Engineer Trainee — iLink Multitech Solutions', sub: '2025 – Present · MEAN Stack + C#', c: 'var(--accent2)' },
  { label: 'B.Tech IT — Karpagam College of Engineering',           sub: '2021–2025 · CGPA 8.41',            c: 'var(--accent)' },
  { label: 'HSC — Bharathi Higher Secondary School',                sub: '2020–2021 · 91.8%',                 c: '#ffd166' },
];

export default function About() {
  useReveal();

  return (
    <section id="about" className="sec">
      <p className="sec-lbl">Who I Am</p>
      <h2 className="sec-h2">About <span>Me</span></h2>

      <div className="about-g">
        <div className="rev">
          <p className="about-p">
            I'm a <strong>B.Tech Information Technology</strong> graduate from Karpagam College of
            Engineering (CGPA 8.41), with a deep passion for building web applications that are both
            powerful and delightful to use.
          </p>
          <p className="about-p">
            I'm currently working as a <strong>Software Engineer Trainee at iLink Multitech Solutions</strong>,
            contributing to real-world projects using the MEAN stack and C#. I actively leverage AI
            tools like <strong>GitHub Copilot</strong> to write better code, faster — and I'm passionate
            about continuous learning in the ever-evolving tech landscape.
          </p>
          <p className="about-p">
            My goal is to craft scalable full-stack products that solve real-world problems — whether
            it's a hostel management system, an e-learning platform, or a productivity tool. I thrive
            at the intersection of clean code and great user experience.
          </p>

          <div className="stats">
            {STATS.map((s) => (
              <div key={s.l} className="stat">
                <div className="stat-n">{s.n}</div>
                <div className="stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rev d2" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="profile-card">
            <div className="avatar">G</div>
            <div className="p-name">Gugan M K</div>
            <div className="p-role">Software Engineer Trainee · Chennai, TN</div>
            <div className="tags">
              {['MERN Stack', 'Angular', 'C#', 'Figma', 'GitHub Copilot'].map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <div className="exp-block">
              <div className="exp-ttl">Timeline</div>
              {TIMELINE.map((e) => (
                <div key={e.label} className="exp-row">
                  <div className="exp-d" style={{ background: e.c }} />
                  <div>
                    <div className="exp-main">{e.label}</div>
                    <div className="exp-sub">{e.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
