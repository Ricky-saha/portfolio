import Button from '../components/Button';
import Label from '../components/Label';
import RuntimeSchematic from '../components/RuntimeSchematic';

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
          <p className="max-w-prose text-body-lg text-pretty text-muted">
            I’m Ricky Saha, a software engineer at Thirty Signals working across AI agents, durable infrastructure, cloud
            deployments, and product engineering: from Firecracker microVMs, LiteLLM proxies, and Terraform-backed AWS and
            Azure pipelines to production Next.js and Temporal workflows.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-4">
            <Button to="/#work">Explore selected work</Button>
            <Button to="/#contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>
        <div className="border-line lg:col-span-5 lg:border-l lg:pl-8">
          <RuntimeSchematic />
        </div>
      </div>
    </section>
  );
}
