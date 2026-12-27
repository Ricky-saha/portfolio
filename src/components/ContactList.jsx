import { site } from '../data/site';
import Label from './Label';
import SmartLink from './SmartLink';

const channels = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, meta: 'Direct' },
  { label: 'GitHub', value: site.github.label, href: site.github.href, meta: 'Code' },
  { label: 'LinkedIn', value: site.linkedin.label, href: site.linkedin.href, meta: 'Profile' },
  { label: 'Phone', value: site.phone.label, href: site.phone.href, meta: site.base },
];

export default function ContactList() {
  return (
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
  );
}
