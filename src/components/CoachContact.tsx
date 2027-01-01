import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, ChevronDown, MessageCircle, MessagesSquare } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './ui/dialog';
import { coachLink, coachTopics, requestReply, type CoachTopic, type ContactSource } from '../lib/coachContact';
import { trackLeadEvent } from '../lib/leadEvents';
import './CoachContact.css';

function WhatsApp({ topic }: { topic: CoachTopic }) {
  return (
    <a className="coach-whatsapp" href={coachLink(topic)} data-coach-source={topic}
       target="_blank" rel="noopener noreferrer">
      <MessageCircle size={19} aria-hidden="true" />
      Ask on WhatsApp
      <ArrowRight size={17} aria-hidden="true" />
    </a>
  );
}

function ReplyForm({ source, onSaved }: { source: ContactSource; onSaved: () => void }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const data = new FormData(event.currentTarget);
    const digits = String(data.get('phone') ?? '').replace(/\D/g, '');
    if (!String(data.get('name') ?? '').trim()) return setError('Enter your name.');
    if (!/^\+?[\d ().-]{7,30}$/.test(String(data.get('phone') ?? '').trim()) || !/^[1-9]\d{9,14}$/.test(digits)) {
      return setError('Use 10 to 15 digits including the country code, with no leading zero.');
    }
    sending.current = true;
    setError('');
    setPending(true);
    const saved = await requestReply(data, source);
    if (saved) {
      onSaved();
    } else {
      sending.current = false;
      setPending(false);
      setError('We couldn’t confirm your request. Please check your details or use WhatsApp instead.');
      trackLeadEvent('coach_request_error', 'coach_request', source);
    }
  }

  return (
    <form method="post" className="coach-form" onSubmit={submit} onInput={() => setError('')} aria-busy={pending}>
      <label>First name
        <input name="name" autoComplete="given-name" maxLength={70} required disabled={pending} />
      </label>
      <label>Email
        <input name="email" type="email" autoComplete="email" maxLength={254} required disabled={pending} />
      </label>
      <label>WhatsApp number with country code
        <input name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210"
          maxLength={30} required disabled={pending} />
      </label>
      <label className="coach-consent">
        <input type="checkbox" name="consent" value="yes" required disabled={pending} />
        <span>I agree that KN0X-FIT can save my contact details and reply by WhatsApp or email about coaching.</span>
      </label>
      <p className="coach-small">
        {source === 'tools' && 'Your measurements and results stay private. '}
        <a href="/privacy-policy/#coach-requests" target="_blank" rel="noopener noreferrer">Privacy policy</a>
      </p>
      {error && <p className="coach-error" role="alert">{error}</p>}
      <button className="coach-submit" type="submit" disabled={pending}>
        {pending ? 'Sending request…' : 'Request a coach reply'} <ArrowRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}

export function CoachContact({ topic, reply = false }: { topic: CoachTopic; reply?: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [formOpen, setFormOpen] = useState(reply);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [formOpen, saved]);
  const source: ContactSource = topic === 'website' ? 'website' : 'tools';
  const trigger = reply ? 'Have a coach contact me' : 'Ask a coach';

  return (
    <Dialog onOpenChange={open => {
      if (!open) return;
      setSaved(false);
      setFormOpen(reply);
      trackLeadEvent('coach_contact_open', 'coach_contact', topic);
      if (reply) trackLeadEvent('coach_request_start', 'coach_request', source);
    }}>
      <DialogTrigger type="button" className={reply ? 'coach-reply' : 'coach-trigger'}>
        {!reply && <MessageCircle size={18} aria-hidden="true" />}
        {trigger}
      </DialogTrigger>
      <DialogContent className="coach-dialog" onOpenAutoFocus={event => {
        // Avoid opening the mobile keyboard before the visitor selects a field.
        event.preventDefault();
        heading.current?.focus({ preventScroll: true });
      }}>
        <div className="coach-brand"><MessagesSquare size={18} aria-hidden="true" /> KN0X-FIT Coaching</div>
        <DialogTitle asChild>
          <h2 ref={heading} tabIndex={-1}>
            {saved ? 'Request received' : formOpen ? 'Let a coach reach out' : 'Ask a coach'}
          </h2>
        </DialogTitle>
        <DialogDescription className="coach-description">
          {saved ? 'A KN0X-FIT coach can now reply to your enquiry by WhatsApp or email.'
            : formOpen ? 'Leave your details for a reply about our coaching plans.'
            : 'Start with this question or edit it in WhatsApp before you send it.'}
        </DialogDescription>
        {saved ? (
          <div role="status">
            <DialogClose className="coach-submit"><Check size={18} aria-hidden="true" /> Done</DialogClose>
          </div>
        ) : formOpen ? (
          <>
            <ReplyForm source={source} onSaved={() => setSaved(true)} />
            <a className="coach-alternate" href={coachLink(topic)} data-coach-source={topic}
              target="_blank" rel="noopener noreferrer">Prefer WhatsApp? Open a draft</a>
          </>
        ) : (
          <>
            <blockquote>“Hi KN0X-FIT! {coachTopics[topic].question}”</blockquote>
            <WhatsApp topic={topic} />
            <button type="button" className="coach-alternate" onClick={() => {
              setFormOpen(true);
              trackLeadEvent('coach_request_start', 'coach_request', source);
            }}>
              Have a coach contact me <ChevronDown size={16} aria-hidden="true" />
            </button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function CoachPrompt({ topic }: { topic: CoachTopic }) {
  const directory = topic === 'tools';
  return (
    <aside className={directory ? 'coach-prompt coach-directory' : 'coach-prompt coach-result'}>
      <div>
        <h2 id={"ask-about-" + topic}>{coachTopics[topic].title}</h2>
        <p>{directory ? 'Ask a coach which tool fits your goal.' : 'Your numbers stay private. You can edit the message before sending.'}</p>
      </div>
      <div className="coach-options">
        <WhatsApp topic={topic} />
        <CoachContact topic={topic} reply />
      </div>
    </aside>
  );
}
