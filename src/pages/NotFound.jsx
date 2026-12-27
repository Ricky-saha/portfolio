import Button from '../components/Button';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found — Ricky Saha');
  return (
    <section className="shell flex flex-col items-start gap-4 py-24">
      <h1 className="font-display text-display-lg">Page not found</h1>
      <p className="max-w-prose text-body-lg text-muted">There’s nothing at this address. The work is all on the home page.</p>
      <div className="pt-2">
        <Button to="/">Go to the home page</Button>
      </div>
    </section>
  );
}
