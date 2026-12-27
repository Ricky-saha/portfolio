import Label from '../components/Label';
import SectionHeading from '../components/SectionHeading';
import { disciplines } from '../data/site';

export default function Disciplines() {
  return (
    <section className="bg-band text-band-ink">
      <div className="shell py-16 lg:py-24">
        <div className="mb-10 grid gap-6 md:mb-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-5">
            <SectionHeading
              label="02 / Engineering disciplines"
              title="How I build intelligent systems"
              labelClassName="text-band-accent"
            />
          </div>
          <p className="max-w-prose text-body-lg text-pretty text-band-muted lg:col-span-7">
            Moving AI from fragile demos to dependable software requires isolation, observable state transitions, bounded
            payloads, and disciplined cloud automation.
          </p>
        </div>

        <ol className="divide-y divide-band-line border-y border-band-line">
          {disciplines.map(({ label, title, copy }, i) => (
            <li key={label} className="grid gap-3 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8">
              <Label strong className="text-band-accent lg:col-span-3">
                0{i + 1} · {label}
              </Label>
              <h3 className="font-display text-headline-sm lg:col-span-4">{title}</h3>
              <p className="text-body-md text-pretty text-band-muted lg:col-span-5">{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
