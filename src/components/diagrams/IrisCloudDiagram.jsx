import { Arrow, DashedLink, Node, SideNode } from './primitives';

export default function IrisCloudDiagram() {
  return (
    <div className="flex flex-col md:flex-row md:items-center">
      <Node title="Orchestrator" sub="Boot · Idle-stop" />
      <Arrow />
      <div>
        <SideNode>Pre-warmed root disk</SideNode>
        <DashedLink />
        <Node title="Firecracker VM" sub="Isolated tenant" tone="accent" />
        <DashedLink />
        <SideNode>Snapshot state</SideNode>
      </div>
      <Arrow accent />
      <Node title="LiteLLM proxy" sub="Temporary capped keys" tone="solid" />
    </div>
  );
}
