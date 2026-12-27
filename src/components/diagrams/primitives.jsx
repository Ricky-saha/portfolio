const tones = {
  plain: 'border-line bg-low text-ink',
  accent: 'border-primary bg-raised text-primary',
  solid: 'border-band bg-band text-band-ink',
};

export function Node({ title, sub, tone = 'plain', children }) {
  return (
    <div className={`rounded-sm border px-4 py-4 text-center font-mono ${tones[tone]}`}>
      <p className="text-label-md uppercase">{title}</p>
      {children}
      {sub && <p className={`mt-1 text-label-xs uppercase ${tone === 'solid' ? 'text-band-accent' : 'text-muted'}`}>{sub}</p>}
    </div>
  );
}

export function SideNode({ children }) {
  return (
    <div className="rounded-sm border border-line bg-surface px-3 py-2 text-center font-mono text-label-xs text-muted uppercase">
      {children}
    </div>
  );
}

// Points down when nodes are stacked on small screens, and right once they sit in a row.
export function Arrow({ accent = false }) {
  const [line, head] = accent ? ['bg-primary', 'border-primary'] : ['bg-outline', 'border-outline'];
  return (
    <div aria-hidden="true" className={`relative mx-auto h-8 w-px shrink-0 md:mx-0 md:h-px md:w-auto md:min-w-8 md:flex-1 ${line}`}>
      <span
        className={`absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 rotate-45 border-r border-b md:top-1/2 md:right-0 md:left-auto md:translate-x-0 md:-translate-y-1/2 md:-rotate-45 ${head}`}
      />
    </div>
  );
}

export function DashedLink() {
  return <div aria-hidden="true" className="mx-auto h-5 w-px border-l border-dashed border-outline" />;
}
