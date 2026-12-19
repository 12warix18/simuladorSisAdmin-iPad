import { Activity, Cloud, Container, Cpu, Database, Network, Server, Shield } from 'lucide-react';
import { webLabManager, type TopologyNode } from '../services/webLabManager';

interface LiveTopologyPanelProps {
  revision: number;
}

const STATUS_STYLE: Record<TopologyNode['status'], { stroke: string; fill: string; badge: string }> = {
  active: { stroke: '#38bdf8', fill: 'rgba(56, 189, 248, 0.14)', badge: 'text-sky-300' },
  ok: { stroke: '#10b981', fill: 'rgba(16, 185, 129, 0.12)', badge: 'text-emerald-300' },
  warn: { stroke: '#f59e0b', fill: 'rgba(245, 158, 11, 0.12)', badge: 'text-amber-300' },
  err: { stroke: '#f43f5e', fill: 'rgba(244, 63, 94, 0.14)', badge: 'text-rose-300' },
};

function GroupIcon({ group }: { group: TopologyNode['group'] }) {
  switch (group) {
    case 'core':
      return <Server className="h-3.5 w-3.5 text-sky-400" />;
    case 'network':
      return <Network className="h-3.5 w-3.5 text-cyan-400" />;
    case 'storage':
      return <Database className="h-3.5 w-3.5 text-amber-400" />;
    case 'security':
      return <Shield className="h-3.5 w-3.5 text-rose-400" />;
    default:
      return <Cpu className="h-3.5 w-3.5 text-emerald-400" />;
  }
}

export function LiveTopologyPanel({ revision }: LiveTopologyPanelProps) {
  void revision;
  const snap = webLabManager.getTopologySnapshot();
  const rootNode = snap.nodes[0];
  const leafNodes = snap.nodes.slice(1);

  const width = 560;
  const cols = Math.min(3, Math.max(1, leafNodes.length));
  const rows = Math.ceil(leafNodes.length / cols);
  const height = Math.max(250, 130 + rows * 95);
  const rootX = width / 2;
  const rootY = 44;

  const nodePositions = new Map<string, { x: number; y: number }>();
  if (rootNode) nodePositions.set(rootNode.id, { x: rootX, y: rootY });

  leafNodes.forEach((node, idx) => {
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const itemsInRow = row === rows - 1 && leafNodes.length % cols !== 0 ? leafNodes.length % cols : cols;
    const spacing = width / (itemsInRow + 1);
    nodePositions.set(node.id, { x: spacing * (col + 1), y: 148 + row * 92 });
  });

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          {snap.kind === 'k8s' || snap.kind === 'docker' ? (
            <Container className="h-4 w-4 text-sky-400" />
          ) : snap.kind === 'azure' || snap.kind === 'aws' || snap.kind === 'gcp' ? (
            <Cloud className="h-4 w-4 text-sky-400" />
          ) : (
            <Activity className="h-4 w-4 text-emerald-400" />
          )}
          <div>
            <h3 className="text-xs font-semibold text-white">{snap.title}</h3>
            <p className="text-[11px] text-slate-400">{snap.subtitle}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {snap.badges.map((b) => (
            <span key={b} className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {snap.nodes.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-500">
            Inicia un laboratorio para visualizar su topología en vivo.
          </div>
        ) : (
          <div className="space-y-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2">
              <svg viewBox={`0 0 ${width} ${height}`} className="w-full select-none">
                {snap.edges.map((edge, idx) => {
                  const p1 = nodePositions.get(edge.from);
                  const p2 = nodePositions.get(edge.to);
                  if (!p1 || !p2) return null;
                  const mx = (p1.x + p2.x) / 2;
                  const my = (p1.y + p2.y) / 2;
                  return (
                    <g key={`${edge.from}-${edge.to}-${idx}`}>
                      <line
                        x1={p1.x}
                        y1={p1.y + 22}
                        x2={p2.x}
                        y2={p2.y - 22}
                        stroke="#334155"
                        strokeWidth={1.6}
                        strokeDasharray="4 3"
                      />
                      {edge.label && (
                        <text x={mx} y={my} textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                          {edge.label}
                        </text>
                      )}
                    </g>
                  );
                })}

                {snap.nodes.map((node) => {
                  const pos = nodePositions.get(node.id);
                  if (!pos) return null;
                  const st = STATUS_STYLE[node.status];
                  const boxW = 152;
                  const boxH = 48;
                  return (
                    <g key={node.id} transform={`translate(${pos.x - boxW / 2}, ${pos.y - boxH / 2})`}>
                      <rect
                        width={boxW}
                        height={boxH}
                        rx={8}
                        fill={st.fill}
                        stroke={st.stroke}
                        strokeWidth={1.5}
                      />
                      <text
                        x={boxW / 2}
                        y={20}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="monospace"
                      >
                        {node.label.slice(0, 20)}
                      </text>
                      {node.sublabel && (
                        <text
                          x={boxW / 2}
                          y={35}
                          textAnchor="middle"
                          fill="#94a3b8"
                          fontSize="9"
                          fontFamily="monospace"
                        >
                          {node.sublabel.slice(0, 24)}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {snap.nodes.map((node) => (
                <div
                  key={`card-${node.id}`}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <GroupIcon group={node.group} />
                    <div>
                      <div className="font-mono font-semibold text-slate-100">{node.label}</div>
                      {node.sublabel && <div className="text-[11px] text-slate-400">{node.sublabel}</div>}
                    </div>
                  </div>
                  <span className={`font-mono text-[10px] uppercase ${STATUS_STYLE[node.status].badge}`}>
                    {node.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
