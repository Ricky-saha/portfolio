import { useEffect, useState } from 'react';
import Button from '../components/Button';
import Label from '../components/Label';
import SectionHeading from '../components/SectionHeading';
import SmartLink from '../components/SmartLink';
import { site } from '../data/site';

const channels = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, meta: 'Direct' },
  { label: 'GitHub', value: site.github.label, href: site.github.href, meta: 'Code' },
  { label: 'LinkedIn', value: site.linkedin.label, href: site.linkedin.href, meta: 'Profile' },
  { label: 'Phone', value: site.phone.label, href: site.phone.href, meta: site.base },
];

const copyLabels = { idle: 'Copy email', copied: 'Copied to clipboard', failed: 'Couldn’t copy' };

function CopyEmailButton() {
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <Button variant="secondary" onClick={copy} className="sm:min-w-48">
      <span aria-live="polite">{copyLabels[status]}</span>
    </Button>
  );
}

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="outline-none">
      <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div className="flex flex-col gap-4">
          <SectionHeading
            label="05 / Contact"
            title="Have something interesting to build?"
            labelClassName="text-primary"
          />
          <p className="max-w-prose text-body-lg text-pretty text-muted">
            Always glad to talk about agentic infrastructure, distributed systems, or thoughtful product engineering.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-4">
            <Button to={`mailto:${site.email}`}>Send an email</Button>
            <CopyEmailButton />
          </div>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {channels.map(({ label, value, href, meta }) => (
            <li key={label} className="flex items-center justify-between gap-4 py-4">
              <div className="flex min-w-0 flex-col">
                <Label>{label}</Label>
                <SmartLink to={href} className="py-1 text-body-md break-words tabular-nums hover:text-primary">
                  {value}
                </SmartLink>
              </div>
              <span className="shrink-0">
                <Label>{meta}</Label>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
