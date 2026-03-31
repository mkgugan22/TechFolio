import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { CONTACT_LINKS } from '../data';
import useReveal from '../hooks/useReveal';

// ─────────────────────────────────────────────────────────────────────────────
//  EmailJS credentials — loaded from environment variables.
//  To set them up:
//    1. Copy  .env.example  →  .env.local
//    2. Fill in your real values from emailjs.com
//    3. Restart the dev server (npm start)
// ─────────────────────────────────────────────────────────────────────────────
const SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  useReveal();

  const [f, setF]         = useState({ name: '', email: '', msg: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Guard: make sure env vars are configured
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY ||
        SERVICE_ID === 'YOUR_SERVICE_ID') {
      alert(
        'EmailJS is not configured yet.\n\n' +
        'Copy .env.example → .env.local and fill in your EmailJS credentials,\n' +
        'then restart the dev server.'
      );
      return;
    }

    setStatus('sending');

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name:  f.name,
          from_email: f.email,
          message:    f.msg,
          to_name:    'Gugan',
          reply_to:   f.email,
        },
        PUBLIC_KEY          // ← pass the public key here (SDK v4 pattern)
      );

      setStatus('success');
      setF({ name: '', email: '', msg: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="sec">
      <p className="sec-lbl">Say Hello</p>
      <h2 className="sec-h2">Get In <span>Touch</span></h2>

      <div className="contact-g">
        {/* ── left: info ── */}
        <div className="rev">
          <p className="c-intro">
            I'm always open to discussing new projects, interesting ideas, or opportunities.
            Whether you want to collaborate or just want to say hi — feel free to reach out!
          </p>

          <div className="c-links">
            {CONTACT_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="c-link"
              >
                <div className="c-ico" style={{ background: l.bg }}>
                  <svg viewBox="0 0 24 24">
                    <path fill="#fff" d={l.icon} />
                  </svg>
                </div>
                <div>
                  <div className="c-lbl">{l.label}</div>
                  <div className="c-val">{l.val}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ── right: form ── */}
        <div className="rev d2">
          {status === 'success' ? (
            <div className="success">
              <div className="success-icon">✅</div>
              <div className="success-h">Message Sent!</div>
              <p className="success-p">Thanks for reaching out — Gugan will get back to you soon.</p>
              <button
                className="btn-o"
                onClick={() => setStatus('idle')}
                style={{ marginTop: '1.25rem' }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <div className="fg">
                <label className="flbl">Your Name</label>
                <input
                  className="fin"
                  placeholder="Jane Smith"
                  value={f.name}
                  onChange={(e) => setF({ ...f, name: e.target.value })}
                  required
                />
              </div>

              <div className="fg">
                <label className="flbl">Email Address</label>
                <input
                  className="fin"
                  type="email"
                  placeholder="jane@example.com"
                  value={f.email}
                  onChange={(e) => setF({ ...f, email: e.target.value })}
                  required
                />
              </div>

              <div className="fg">
                <label className="flbl">Message</label>
                <textarea
                  className="fta"
                  placeholder="Tell me about your project or opportunity..."
                  value={f.msg}
                  onChange={(e) => setF({ ...f, msg: e.target.value })}
                  required
                />
              </div>

              {status === 'error' && (
                <div
                  style={{
                    background: 'rgba(255,107,107,.12)',
                    border: '1px solid rgba(255,107,107,.3)',
                    color: '#ff6b6b',
                    borderRadius: '10px',
                    padding: '.75rem 1rem',
                    fontSize: '.85rem',
                  }}
                >
                  ⚠️ Something went wrong. Please email directly at{' '}
                  <a href="mailto:mkgugan22@gmail.com" style={{ color: '#ff6b6b' }}>
                    mkgugan22@gmail.com
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="fsub"
                disabled={status === 'sending'}
                style={{
                  opacity: status === 'sending' ? 0.7 : 1,
                  cursor:  status === 'sending' ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'sending' ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.6rem' }}>
                    <span
                      style={{
                        width: '16px',
                        height: '16px',
                        border: '2px solid rgba(255,255,255,.3)',
                        borderTopColor: '#fff',
                        borderRadius: '50%',
                        display: 'inline-block',
                        animation: 'spin .7s linear infinite',
                      }}
                    />
                    Sending…
                  </span>
                ) : (
                  'Send Message →'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
