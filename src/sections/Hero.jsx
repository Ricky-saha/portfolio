import Button from '../components/Button';
import ContactList from '../components/ContactList';
import Label from '../components/Label';

export default function Hero() {
  return (
    <section id="top" tabIndex={-1} className="border-b border-line outline-none">
      <div className="shell grid gap-12 pt-12 pb-16 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-24">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <Label strong className="text-primary">
            Systems · Agentic infrastructure · Cloud deployments
          </Label>
          <h1 className="font-display text-display-lg text-balance">
            Building software that thinks, isolates, and holds up in production.
          </h1>
          <div className="flex max-w-prose flex-col gap-4 text-body-lg text-pretty text-muted">
            <p>
              I’m Ricky Saha, a Software Engineer at Thirty Signals, working across AI agents, infrastructure, DevOps, and
              product engineering. I build AI-powered systems and work across the entire engineering stack — from building AI
              infrastructure and cloud systems to developing scalable applications, managing DevOps, and handling end-to-end
              deployments across cloud environments using Next.js, Temporal, AWS, and Azure.
            </p>
            <p>
              I enjoy tackling complex engineering challenges and turning ideas into reliable, scalable, production-ready
              products.
            </p>
          </div>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-4">
            <Button to="/#work">Explore selected work</Button>
            <Button to="/#contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>
        <div className="border-line lg:col-span-5 lg:border-l lg:pl-8">
          <ContactList />
        </div>
      </div>
    </section>
  );
}
