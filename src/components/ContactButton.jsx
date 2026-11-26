import { useEffect, useId, useRef, useState } from 'react';
import { profile } from '../data.js';
import { CloseIcon, LinkedInIcon, MailIcon } from './Icons.jsx';

const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers that block the Clipboard API.
    const input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    const ok = document.execCommand('copy');
    input.remove();
    return ok;
  }
}

// A button that opens a small contact window instead of relying on a mail app being set up.
export default function ContactButton({ className = 'btn btn--ghost', children }) {
  const dialog = useRef(null);
  const titleId = useId();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = dialog.current;
    // Close only when the click lands outside the window (on the backdrop).
    const closeOnBackdrop = (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) d.close();
    };
    d?.addEventListener('click', closeOnBackdrop);
    return () => d?.removeEventListener('click', closeOnBackdrop);
  }, []);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const onCopy = async () => setCopied(await copyText(profile.email));

  return (
    <>
      <button type="button" className={className} onClick={() => dialog.current?.showModal()}>
        {children}
      </button>

      <dialog ref={dialog} className="contact-dialog" aria-labelledby={titleId}>
        <div className="contact-dialog__head">
          <div>
            <p className="kicker">Contact</p>
            <h2 id={titleId} className="tile__title tile__title--sm">
              Get in touch with {profile.firstName}
            </h2>
          </div>
          <button type="button" className="round-btn" onClick={() => dialog.current?.close()} aria-label="Close">
            <CloseIcon />
          </button>
        </div>

        <div className="copy-field">
          <span className="copy-field__value">{profile.email}</span>
          <button type="button" className="btn btn--primary btn--sm" onClick={onCopy}>
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>
        <p className="contact-dialog__status" role="status">
          {copied ? 'Email address copied to your clipboard.' : ''}
        </p>

        <div className="contact-dialog__options">
          <a className="contact-option" href={gmailUrl} target="_blank" rel="noreferrer">
            <MailIcon />
            <span>
              <strong>Open in Gmail</strong>
              <span className="muted">Write the email in your browser</span>
            </span>
          </a>
          <a className="contact-option" href={`mailto:${profile.email}`}>
            <MailIcon />
            <span>
              <strong>Open mail app</strong>
              <span className="muted">Apple Mail, Outlook and others</span>
            </span>
          </a>
          <a className="contact-option" href={profile.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon />
            <span>
              <strong>Message on LinkedIn</strong>
              <span className="muted">Connect or send a message</span>
            </span>
          </a>
        </div>
      </dialog>
    </>
  );
}
