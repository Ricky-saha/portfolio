import { Arrow, Node } from './primitives';

export default function FraudDiagram() {
  return (
    <div className="flex flex-col md:flex-row md:items-center">
      <Node title="Next.js SSR" sub="6 Node services" />
      <Arrow />
      <Node title="Payload chunker" sub="Hard limit per payload" tone="accent">
        <div className="my-3 flex justify-center gap-2">
          {[1, 2, 3].map((chunk) => (
            <span key={chunk} className="rounded-sm border border-primary bg-tint px-2 py-1 text-label-xs">
              ≤2 MB
            </span>
          ))}
        </div>
      </Node>
      <Arrow accent />
      <Node title="12 Temporal flows" sub="Durable execution" tone="solid" />
    </div>
  );
}
