import { SOCIALS } from '../data';
import SvgIcon from './SvgIcon';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-orbs">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
      </div>
      <div className="hero-grid" />

      <div className="hero-inner">
        <div className="hero-chip">Open to new opportunities</div>

        <h1 className="hero-h1">
          <span className="name-line">Gugan M K</span>
          <em>Full Stack Developer</em>
        </h1>

        <p className="hero-sub">
          B.Tech IT graduate building innovative, user-centric web solutions with the MEAN &amp;
          MERN stack. Passionate about clean code, great UX, and emerging technologies.
        </p>

        <div className="hero-ctas">
          <a href="#projects" className="btn-p">View My Work</a>
          <a href="#contact" className="btn-o">Get In Touch</a>
        </div>

        <div className="hero-socials">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="soc"
              title={s.label}
            >
              <SvgIcon path={s.path} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
