import Label from './Label';
import SmartLink from './SmartLink';

// Hairline-divided rows: title, one line of detail, and a mono label on the right.
export default function RowList({ rows, metaClassName }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {rows.map(({ title, copy, meta, href }) => (
        <li key={title} className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex min-w-0 flex-col gap-1">
            {href ? (
              <SmartLink to={href} className="text-title-md text-ink underline-offset-4 hover:text-primary hover:underline">
                {title}
              </SmartLink>
            ) : (
              <span className="text-title-md text-ink">{title}</span>
            )}
            <span className="text-body-sm text-muted">{copy}</span>
          </div>
          <span className="shrink-0">
            <Label className={metaClassName}>{meta}</Label>
          </span>
        </li>
      ))}
    </ul>
  );
}
