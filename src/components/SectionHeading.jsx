import Label from './Label';

export default function SectionHeading({ label, title, labelClassName }) {
  return (
    <div className="flex flex-col gap-2">
      <Label strong className={labelClassName}>
        {label}
      </Label>
      <h2 className="font-display text-display-md text-balance">{title}</h2>
    </div>
  );
}
