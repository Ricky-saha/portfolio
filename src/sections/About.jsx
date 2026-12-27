import portrait from '../assets/portrait.jpg';
import Label from '../components/Label';
import RowList from '../components/RowList';
import SectionHeading from '../components/SectionHeading';
import SmartLink from '../components/SmartLink';
import { experiments } from '../data/site';

const facts = [
  ['Currently', 'SDE 1 at Thirty Signals, Gurugram'],
  ['Education', 'B.Tech ECE, MSIT New Delhi (8.51 CGPA)'],
  ['Recognition', 'Performance Bonus FY26 (only intern awarded)'],
];

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="border-b border-line outline-none">
      <div className="shell grid gap-10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <SectionHeading label="03 / About" title="Engineer first, builder by habit." />
          <img
            src={portrait}
            alt="Ricky Saha"
            width="721"
            height="900"
            loading="lazy"
            className="aspect-[4/5] w-full max-w-64 rounded-sm border border-line object-cover"
          />
          <dl className="flex flex-col gap-3 border-t border-line pt-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <Label as="dt">{label}</Label>
                <dd className="text-body-md">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-8">
          <p className="max-w-prose text-body-lg text-pretty">
            I care about software that feels calm on the surface because the underlying engineering is sound. Whether I’m
            shaving two minutes off a Firecracker microVM cold boot, debugging an O(n²) Temporal payload failure, or refining
            an Astro SSR interface, I like owning the full path from infrastructure to interaction.
          </p>
          <p className="max-w-prose text-body-md text-pretty text-muted">
            Before joining Thirty Signals, I built backend email and real-time trading systems at Itio Innovex, placed 1st
            Runner-up at HackInvoverse (900+ teams), and reached the Top 10 at HackWithMAIT 6.0 (3,000+ teams).
          </p>
          <SmartLink to="/resume" className="w-fit text-label-lg text-primary underline-offset-4 hover:underline">
            Full experience and résumé →
          </SmartLink>

          <div className="mt-2 flex flex-col gap-4 border-t border-line pt-6">
            <Label as="h3" strong className="text-primary">
              Experiments &amp; systems lab
            </Label>
            <RowList rows={experiments.map(({ stack, ...row }) => ({ ...row, meta: stack }))} />
          </div>
        </div>
      </div>
    </section>
  );
}
