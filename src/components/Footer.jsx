import { site } from '../data/site';
import Label from './Label';
import SmartLink from './SmartLink';

const links = [
  ['GitHub', site.github.href],
  ['LinkedIn', site.linkedin.href],
  ['X', site.x.href],
  ['Substack', site.substack.href],
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-low">
      <div className="shell flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center sm:gap-4">
        <Label>© 2026 {site.name} · {site.base}</Label>
        <ul className="flex flex-wrap gap-x-6">
          {links.map(([label, href]) => (
            <li key={label}>
              <SmartLink
                to={href}
                className="inline-flex min-h-11 items-center font-mono text-label-sm text-muted uppercase hover:text-primary sm:min-h-0"
              >
                {label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
