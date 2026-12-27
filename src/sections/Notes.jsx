import RowList from '../components/RowList';
import SectionHeading from '../components/SectionHeading';
import SmartLink from '../components/SmartLink';
import { notes, site } from '../data/site';

export default function Notes() {
  return (
    <section id="notes" tabIndex={-1} className="border-b border-line outline-none">
      <div className="shell grid gap-8 py-16 lg:grid-cols-12 lg:py-24">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <SectionHeading label="04 / Writing & notes" title="Engineering notes" />
          <p className="text-body-sm text-muted">
            These field notes are still being drafted. Finished ones will go out on Substack.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-8">
          <RowList rows={notes.map((note) => ({ ...note, meta: 'Drafting' }))} metaClassName="text-primary" />
          <SmartLink to={site.substack.href} className="w-fit text-label-lg text-primary underline-offset-4 hover:underline">
            Follow on Substack →
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
