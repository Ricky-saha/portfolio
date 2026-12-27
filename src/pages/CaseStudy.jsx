import { useParams } from 'react-router';
import Button from '../components/Button';
import Figure from '../components/Figure';
import Label from '../components/Label';
import SmartLink from '../components/SmartLink';
import { caseStudies } from '../data/caseStudies';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import NotFound from './NotFound';

function Study({ study, next }) {
  const { slug, index, category, shortTitle, title, intro, facts, figure, challenge, design } = study;
  useDocumentTitle(`${shortTitle} — Case Study — Ricky Saha`);

  return (
    <>
      <section className="border-b border-line">
        <div className="shell py-10 lg:py-16">
          <SmartLink
            to="/#work"
            className="mb-6 inline-flex min-h-11 items-center font-mono text-label-md text-muted uppercase hover:text-primary"
          >
            ← Back to selected work
          </SmartLink>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-8">
              <Label strong className="text-primary">
                Case study {index} · {category}
              </Label>
              <h1 className="font-display text-display-lg text-balance">{title}</h1>
              <p className="max-w-prose text-body-lg text-pretty text-muted">{intro}</p>
            </div>
            <dl className="divide-y divide-line border-y border-line lg:col-span-4">
              {facts.map(({ label, value, accent }) => (
                <div key={label} className="flex items-center justify-between gap-4 py-2">
                  <Label as="dt">{label}</Label>
                  <dd className={`text-right text-body-md tabular-nums ${accent ? 'text-primary' : ''}`}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-10 lg:mt-16">
            <Figure slug={slug} {...figure} />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="shell divide-y divide-line py-4 lg:py-8">
          <div className="grid gap-6 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
            <div className="flex flex-col gap-2 lg:col-span-4">
              <Label strong>01 / The challenge</Label>
              <h2 className="font-display text-headline-lg text-balance">{challenge.title}</h2>
            </div>
            <div className="flex max-w-prose flex-col gap-4 lg:col-span-8">
              <p className="text-body-lg text-pretty">{challenge.lead}</p>
              <p className="text-body-md text-pretty text-muted">{challenge.body}</p>
            </div>
          </div>

          <div className="grid gap-6 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
            <div className="flex flex-col gap-2 lg:col-span-4">
              <Label strong>02 / System design</Label>
              <h2 className="font-display text-headline-lg text-balance">{design.title}</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:col-span-8">
              {design.parts.map((part) => (
                <div key={part.label} className="flex flex-col gap-2 border-t border-line pt-4">
                  <Label strong className="text-primary">
                    {part.label}
                  </Label>
                  <h3 className="text-title-lg">{part.title}</h3>
                  <p className="text-body-md text-pretty text-muted">{part.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell flex flex-col justify-between gap-6 py-12 sm:flex-row sm:items-center lg:py-16">
        <div className="flex flex-col gap-1">
          <Label>Next case study</Label>
          <SmartLink to={`/work/${next.slug}`} className="font-display text-headline-md hover:text-primary">
            {next.shortTitle} →
          </SmartLink>
        </div>
        <Button to="/#work" variant="secondary">
          View all work
        </Button>
      </section>
    </>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const position = caseStudies.findIndex((study) => study.slug === slug);
  if (position === -1) return <NotFound />;
  return <Study study={caseStudies[position]} next={caseStudies[(position + 1) % caseStudies.length]} />;
}
