import { useState } from 'react';
import { NAV } from '../data';

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div
        className="nav-logo"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        GMK
      </div>

      <ul className={`nav-links${open ? ' open' : ''}`}>
        {NAV.map((n) => (
          <li key={n}>
            <a
              href={`#${n.toLowerCase()}`}
              className={active === n.toLowerCase() ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {n}
            </a>
          </li>
        ))}
      </ul>

      <button className="hbg" onClick={() => setOpen(!open)} aria-label="Menu">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
