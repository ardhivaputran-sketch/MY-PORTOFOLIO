import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setStatus('Please complete your name, a valid email address, and a brief message.');
      return;
    }
    setStatus(`Thanks, ${name.trim()} — your inquiry has been logged in local preview mode.`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="section contact-section" id="contact" data-theme-section="dark">
      <div className="container">
        <div className="contact-shell">
          <div className="contact-top reveal-up">
            <span className="eyebrow text-lime">06 — Start a Conversation</span>
            <h2 className="contact-headline">
              Let&rsquo;s build something <strong>memorable.</strong>
            </h2>
          </div>

          <div className="contact-grid">
            <div className="contact-links-col reveal-up">
              <p className="contact-blurb">
                Available for UI/UX design collaborations, graphic &amp; brand identity, motion
                editing, and frontend web builds.
              </p>

              <div className="contact-directory">
                <a href="mailto:hello@yourdomain.com" className="directory-row">
                  <span className="eyebrow text-muted-light">Email</span>
                  <strong>
                    hello@yourdomain.com <em className="placeholder-tag">(placeholder)</em>
                  </strong>
                </a>
                <a
                  href="https://github.com/Smart-Laundry-Wep-App"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="directory-row"
                >
                  <span className="eyebrow text-muted-light">GitHub</span>
                  <strong>github.com/Smart-Laundry-Wep-App</strong>
                </a>
                <a
                  href="#contact"
                  className="directory-row"
                  onClick={(e) => {
                    e.preventDefault();
                    setStatus('Update the Instagram URL in src/components/Contact.tsx before publishing.');
                  }}
                >
                  <span className="eyebrow text-muted-light">Instagram</span>
                  <strong>
                    @yourinstagram <em className="placeholder-tag">(placeholder)</em>
                  </strong>
                </a>
                <a
                  href="#contact"
                  className="directory-row"
                  onClick={(e) => {
                    e.preventDefault();
                    setStatus('Update the LinkedIn URL in src/components/Contact.tsx before publishing.');
                  }}
                >
                  <span className="eyebrow text-muted-light">LinkedIn</span>
                  <strong>
                    linkedin.com/in/yourprofile <em className="placeholder-tag">(placeholder)</em>
                  </strong>
                </a>
              </div>
            </div>

            <form className="contact-form reveal-up" onSubmit={handleSubmit} noValidate>
              <div className="input-group">
                <label htmlFor="c-name">Your Name</label>
                <input
                  type="text"
                  id="c-name"
                  name="name"
                  required
                  placeholder="Alex Rivera"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label htmlFor="c-email">Email Address</label>
                <input
                  type="email"
                  id="c-email"
                  name="email"
                  required
                  placeholder="alex@studio.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label htmlFor="c-message">Project Brief</label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Tell me about your project, timeline, or idea..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <p className="form-status" role="status" aria-live="polite">
                {status}
              </p>
              <button type="submit" className="btn-editorial is-lime magnetic" data-magnetic>
                <span>Send Inquiry</span>
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </form>
          </div>

          <footer className="portfolio-footer">
            <p>&copy; 2026 Athaya Rana Mahdiyah. Crafted with React, TypeScript &amp; Vite.</p>
            <a href="#hero" className="back-top-link">
              <span>Back to Top</span>
              <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </footer>
        </div>
      </div>
    </section>
  );
}
