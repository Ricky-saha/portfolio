import Label from './Label';
import { diagrams } from './diagrams';

export default function Figure({ slug, caption, aside, specs }) {
  const Diagram = diagrams[slug];
  return (
    <figure className="overflow-hidden rounded-sm border border-line bg-raised">
      <figcaption className="flex flex-col justify-between gap-1 border-b border-line bg-low px-4 py-2 sm:flex-row sm:items-center sm:gap-4 sm:px-6">
        <Label>{caption}</Label>
        <Label className="text-primary">{aside}</Label>
      </figcaption>
      <div className="px-4 py-8 sm:px-8">
        <Diagram />
      </div>
      {specs && (
        <dl className="grid divide-y divide-line border-t border-line bg-low sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {specs.map(({ label, value, accent }) => (
            <div key={label} className="flex flex-col gap-1 p-4">
              <Label as="dt">{label}</Label>
              <dd className={`text-body-sm tabular-nums ${accent ? 'text-primary' : 'text-ink'}`}>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </figure>
  );
}
