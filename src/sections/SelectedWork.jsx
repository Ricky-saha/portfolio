import Button from '../components/Button';
import Figure from '../components/Figure';
import Label from '../components/Label';
import SectionHeading from '../components/SectionHeading';
import SmartLink from '../components/SmartLink';
import { featured, independent, products } from '../data/work';

function FeaturedProject({ project, flip }) {
  const { slug, index, category, year, title, summary, outcomeLabel, outcome, stack, figure } = project;
  return (
    <article className="grid items-start gap-8 py-12 lg:grid-cols-12 lg:py-16">
      <div className={`flex flex-col gap-4 lg:col-span-4 ${flip ? 'lg:order-2' : ''}`}>
        <div className="flex items-center justify-between gap-4">
          <Label strong className="text-primary">
            {index} · {category}
          </Label>
          <Label>{year}</Label>
        </div>
        <h3 className="font-display text-headline-lg">{title}</h3>
        <p className="text-body-md text-pretty text-muted">{summary}</p>
        <div className="flex flex-col gap-1 border-t border-line pt-3">
          <Label>{outcomeLabel}</Label>
          <p className="text-body-sm text-pretty">{outcome}</p>
        </div>
        <p className="font-mono text-label-sm text-muted">{stack}</p>
        <div className="pt-2">
          <Button to={`/work/${slug}`} variant="secondary" aria-label={`Read the ${title} case study`}>
            Read case study
          </Button>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-8">
        <Figure slug={slug} {...figure} />
      </div>
    </article>
  );
}

function ProductProject({ project }) {
  const { index, category, meta, title, stack, summary, footnote, link } = project;
  return (
    <article className="flex flex-col justify-between gap-6 py-12 md:py-0 md:first:pr-8 md:last:pl-8">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <Label strong className="text-primary">
            {index} · {category}
          </Label>
          <Label>{meta}</Label>
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-headline-md">{title}</h3>
          <Label as="p">{stack}</Label>
        </div>
        <p className="text-body-md text-pretty text-muted">{summary}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
        <span className="font-mono text-label-sm text-muted">{footnote}</span>
        <SmartLink to={link.href} className="text-label-lg text-primary underline-offset-4 hover:underline">
          {link.label} →
        </SmartLink>
      </div>
    </article>
  );
}

export default function SelectedWork() {
  return (
    <section id="work" tabIndex={-1} className="border-b border-line outline-none">
      <div className="shell py-16 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <SectionHeading label="01 / Selected work" title="Systems shipped to production" />
          <p className="max-w-md text-body-md text-muted">
            Case studies across multi-tenant agent isolation, durable workflow orchestration, and full-stack product
            engineering.
          </p>
        </div>

        <div className="divide-y divide-line border-t border-line">
          {featured.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} flip={i % 2 === 1} />
          ))}

          <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0 md:py-16">
            {products.map((project) => (
              <ProductProject key={project.title} project={project} />
            ))}
          </div>

          <div className="grid gap-10 pt-12 md:grid-cols-2 md:gap-8 md:pt-16">
            {independent.map(({ index, category, title, summary, href }) => (
              <article key={title} className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-4">
                  <Label strong>
                    {index} · {category}
                  </Label>
                  <SmartLink
                    to={href}
                    aria-label={`${title} on GitHub`}
                    className="shrink-0 font-mono text-label-sm text-primary underline-offset-4 hover:underline"
                  >
                    GitHub →
                  </SmartLink>
                </div>
                <h3 className="font-display text-headline-sm">{title}</h3>
                <p className="text-body-md text-pretty text-muted">{summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
