import { useState } from 'react';
import { runtimeNodes, site } from '../data/site';
import Label from './Label';

function Connector() {
  return (
    <span aria-hidden="true" className="relative h-px min-w-4 flex-1 bg-outline">
      <span className="absolute top-1/2 right-0 size-1.5 -translate-y-1/2 -rotate-45 border-r border-b border-outline" />
    </span>
  );
}

export default function RuntimeSchematic() {
  const [active, setActive] = useState('microvm');

  const renderNode = (id, className = '') => (
    <button
      type="button"
      aria-pressed={active === id}
      onClick={() => setActive(id)}
      className={`min-h-11 rounded-sm border border-line bg-raised px-3 font-mono text-label-xs font-medium text-ink uppercase transition-colors duration-150 hover:border-ink aria-pressed:border-primary aria-pressed:bg-tint aria-pressed:text-primary ${className}`}
    >
      {runtimeNodes[id].label}
    </button>
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <Label>Runtime schematic</Label>
        <Label className="text-primary">Select a node</Label>
      </div>

      <div role="group" aria-label="Agent runtime topology" className="py-2">
        <div className="flex items-center">
          {renderNode('client', 'min-w-20')}
          <Connector />
          {renderNode('microvm')}
          <Connector />
          {renderNode('litellm', 'min-w-20')}
        </div>
        <div aria-hidden="true" className="mx-auto h-6 w-px border-l border-dashed border-outline" />
        <div className="flex justify-center">{renderNode('temporal', 'px-8')}</div>
      </div>

      <p aria-live="polite" className="min-h-15 text-body-sm text-muted">
        <span className="text-ink">{runtimeNodes[active].label}:</span> {runtimeNodes[active].copy}
      </p>

      <dl className="divide-y divide-line border-y border-line">
        <div className="flex items-center justify-between gap-4 py-2">
          <Label as="dt">Deployments</Label>
          <dd className="text-title-md tabular-nums">1,100+ CI/CD (130+ prod)</dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-2">
          <Label as="dt">Base</Label>
          <dd className="text-title-md">{site.base}</dd>
        </div>
      </dl>
    </div>
  );
}
