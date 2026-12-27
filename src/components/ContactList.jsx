import { Phone } from 'lucide-react';
import { site } from '../data/site';
import BrandIcon from './BrandIcon';
import Label from './Label';
import SmartLink from './SmartLink';

const iconClass = 'size-5';

const channels = [
  {
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    icon: <BrandIcon name="gmail" className={iconClass} />,
  },
  {
    label: 'GitHub',
    value: site.github.label,
    href: site.github.href,
    icon: <BrandIcon name="github" className={iconClass} />,
  },
  {
    label: 'LinkedIn',
    value: site.linkedin.label,
    href: site.linkedin.href,
    icon: <BrandIcon name="linkedin" className={iconClass} />,
  },
  {
    label: 'Phone',
    value: site.phone.label,
    href: site.phone.href,
    icon: <Phone aria-hidden="true" className={iconClass} />,
  },
];

// Each row is a single link, so the icon and the text share one target.
export default function ContactList() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {channels.map(({ label, value, href, icon }) => (
        <li key={label}>
          <SmartLink to={href} className="group flex items-center justify-between gap-4 py-4">
            <span className="flex min-w-0 flex-col">
              <Label>{label}</Label>
              <span className="py-1 text-body-md break-words tabular-nums group-hover:text-primary">{value}</span>
            </span>
            <span className="shrink-0 text-muted group-hover:text-primary">{icon}</span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
