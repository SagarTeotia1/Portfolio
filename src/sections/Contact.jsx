import { useForm, ValidationError } from '@formspree/react';
import { email, links } from '../data/site';

export default function Contact() {
  const [state, submit] = useForm('mpwrnpdv');

  return (
    <section id="contact" className="block block-alt">
      <div className="wrap split">
        <div>
          <h2>Investing in AI for video? Let’s talk.</h2>
          <p className="lead">I’ll show you the product and the usage behind these numbers.</p>
          <p className="contact-links">
            <a href={`mailto:${email}`}>{email}</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          </p>
        </div>
        {state.succeeded ? (
          <p className="sent" role="status">Message sent. I’ll reply by email.</p>
        ) : (
          <form onSubmit={submit}>
            <label>Name<input name="name" required autoComplete="name" /></label>
            <label>Email<input type="email" name="email" required autoComplete="email" /></label>
            <ValidationError field="email" errors={state.errors} />
            <label>Message<textarea name="message" rows="4" required /></label>
            <ValidationError errors={state.errors} />
            <button className="btn" disabled={state.submitting}>
              {state.submitting ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
      <p className="wrap foot">© 2026 Sagar Teotia, Delhi</p>
    </section>
  );
}
