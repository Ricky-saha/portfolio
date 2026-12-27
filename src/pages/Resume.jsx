import { Download } from 'lucide-react';
import resumePdf from '../assets/Ricky_Saha_Resume.pdf';
import Button from '../components/Button';
import Label from '../components/Label';
import ResumeViewer from '../components/ResumeViewer';
import RowList from '../components/RowList';
import { education, experience, recognition, skills } from '../data/resume';
import { earlierBuilds } from '../data/work';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const FILE_NAME = 'Ricky_Saha_Resume.pdf';

function Block({ title, children }) {
  return (
    <section className="border-t border-line">
      <div className="shell grid gap-6 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <h2 className="font-display text-headline-lg lg:col-span-4">{title}</h2>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export default function Resume() {
  useDocumentTitle('Resume — Ricky Saha');

  return (
    <>
      <div className="shell flex flex-col items-start gap-4 py-12 lg:py-16">
        <h1 className="font-display text-display-lg">Resume</h1>
        <p className="max-w-prose text-body-lg text-pretty text-muted">
          Experience, education, and tools, with the original PDF at the end of the page.
        </p>
        <Button to={resumePdf} download={FILE_NAME} className="mt-2">
          <Download size={16} strokeWidth={1.5} aria-hidden="true" /> Download PDF
        </Button>
      </div>

      <Block title="Experience">
        <ol className="flex flex-col gap-10">
          {experience.map(({ company, role, period, location, points }) => (
            <li key={period} className="flex flex-col gap-4">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <div>
                  <h3 className="text-title-lg">
                    {role}, {company}
                  </h3>
                  <p className="text-body-sm text-muted">{location}</p>
                </div>
                <span className="shrink-0">
                  <Label>{period}</Label>
                </span>
              </div>
              <ul className="flex max-w-prose list-disc flex-col gap-2 pl-4 marker:text-outline">
                {points.map((point) => (
                  <li key={point} className="text-body-md text-pretty text-muted">
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Block>

      <Block title="Skills">
        <dl className="divide-y divide-line border-y border-line">
          {skills.map(({ label, items }) => (
            <div key={label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-4">
              <Label as="dt">{label}</Label>
              <dd className="text-body-md">{items}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Education">
        <RowList rows={education} />
      </Block>

      <Block title="Recognition">
        <RowList rows={recognition} />
      </Block>

      <Block title="Earlier builds">
        <RowList rows={earlierBuilds.map(({ title, copy, stack, href }) => ({ title, copy, href, meta: stack }))} />
      </Block>

      <Block title="Original PDF">
        <ResumeViewer src={resumePdf} fileName={FILE_NAME} />
      </Block>
    </>
  );
}
