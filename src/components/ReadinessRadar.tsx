import { Compass } from 'lucide-react';
import type { LabSummary, UsageStats } from '../types';

export interface CertReadinessItem {
  id: string;
  label: string;
  score: number;
  labsDone: number;
  labsTotal: number;
  examPct: number | null;
}

const DOMAIN_DEFS: Array<{
  id: string;
  label: string;
  matchLab: (l: LabSummary) => boolean;
  examTracks: string[];
}> = [
  {
    id: 'lpic1',
    label: 'LPIC-1',
    matchLab: (l) => l.track === 'lpic-101' && !(l.lpicObjective ?? '').includes('RHCSA'),
    examTracks: ['lpic-101', 'lpic-102', 'lpic-1-csv'],
  },
  {
    id: 'lpic2',
    label: 'LPIC-2',
    matchLab: (l) => l.id.startsWith('lpic2-') || l.id === 'lpic1-medio-sql-mysql',
    examTracks: ['lpic-2-csv'],
  },
  {
    id: 'lpic3',
    label: 'LPIC-3',
    matchLab: (l) => l.track === 'lpic-3',
    examTracks: ['lpic-3'],
  },
  {
    id: 'rhcsa',
    label: 'RHCSA',
    matchLab: (l) => (l.lpicObjective ?? '').includes('RHCSA'),
    examTracks: [],
  },
  {
    id: 'k8s',
    label: 'Kubernetes',
    matchLab: (l) => l.id.startsWith('k8s-'),
    examTracks: [],
  },
  {
    id: 'iac',
    label: 'IaC/SRE',
    matchLab: (l) => l.id.startsWith('iac-') || l.id.startsWith('sre-') || l.id.startsWith('devops-'),
    examTracks: [],
  },
  {
    id: 'md102',
    label: 'MD-102',
    matchLab: (l) => l.track === 'windows',
    examTracks: ['windows-admin', 'md102'],
  },
  {
    id: 'ccna',
    label: 'CCNA',
    matchLab: (l) => (l.lpicObjective ?? '').includes('CCNA'),
    examTracks: ['ccna'],
  },
  {
    id: 'azure',
    label: 'Azure',
    matchLab: (l) => (l.lpicObjective ?? '').includes('AZ-'),
    examTracks: ['az-900', 'az-104'],
  },
  {
    id: 'aws',
    label: 'AWS SAA',
    matchLab: (l) => (l.lpicObjective ?? '').includes('AWS'),
    examTracks: ['aws-saa'],
  },
  {
    id: 'secplus',
    label: 'Security+',
    matchLab: (l) => (l.lpicObjective ?? '').includes('Security+') || l.track === 'security',
    examTracks: ['sec-plus'],
  },
];

export function computeCertificationReadiness(
  labs: LabSummary[],
  stats: UsageStats
): CertReadinessItem[] {
  return DOMAIN_DEFS.map((d) => {
    const matchingLabs = labs.filter(d.matchLab);
    const labsTotal = matchingLabs.length;
    const labsDone = matchingLabs.filter((l) => stats.labProgress[l.id]?.completed).length;
    const labRatio = labsTotal > 0 ? (labsDone / labsTotal) * 100 : 0;

    const matchingExams = stats.examHistory.filter((e) =>
      d.examTracks.includes(e.examTrack ?? 'lpic-101')
    );
    const examPct =
      matchingExams.length > 0 ? Math.max(...matchingExams.map((e) => e.percentage)) : null;

    const score =
      examPct !== null ? Math.round(labRatio * 0.55 + examPct * 0.45) : Math.round(labRatio);

    return {
      id: d.id,
      label: d.label,
      score: Math.max(0, Math.min(100, score)),
      labsDone,
      labsTotal,
      examPct,
    };
  });
}

export function ReadinessRadar({ labs, stats }: { labs: LabSummary[]; stats: UsageStats }) {
  const items = computeCertificationReadiness(labs, stats);
  const cx = 175;
  const cy = 155;
  const radius = 104;
  const total = items.length;

  const pointAt = (idx: number, pct: number) => {
    const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
    const r = (radius * Math.max(6, pct)) / 100;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const labelAt = (idx: number) => {
    const angle = (Math.PI * 2 * idx) / total - Math.PI / 2;
    const r = radius + 24;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const polygonPoints = items
    .map((item, i) => {
      const p = pointAt(i, item.score);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
          <Compass className="h-4 w-4 text-sky-400" />
          Radar de Preparación por Certificación Oficial
        </h3>
        <span className="text-[11px] text-slate-400">
          Combina laboratorios superados + mejor nota de simulacro
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
        <div className="flex justify-center lg:col-span-5">
          <svg viewBox="0 0 350 310" className="w-full max-w-[330px]">
            {[25, 50, 75, 100].map((ring) => {
              const pts = items
                .map((_, i) => {
                  const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
                  const r = (radius * ring) / 100;
                  return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
                })
                .join(' ');
              return (
                <polygon
                  key={ring}
                  points={pts}
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth={1}
                />
              );
            })}

            {items.map((item, i) => {
              const outer = pointAt(i, 100);
              const lbl = labelAt(i);
              return (
                <g key={item.id}>
                  <line x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#1e293b" strokeWidth={1} />
                  <text
                    x={lbl.x}
                    y={lbl.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#94a3b8"
                    fontSize="9.5"
                    fontFamily="sans-serif"
                  >
                    {item.label}
                  </text>
                </g>
              );
            })}

            <polygon
              points={polygonPoints}
              fill="rgba(56, 189, 248, 0.22)"
              stroke="#38bdf8"
              strokeWidth={2}
            />
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-7">
          {items.map((item) => {
            const tier =
              item.score >= 80
                ? { text: 'Listo', cls: 'text-emerald-300 bg-emerald-500/15' }
                : item.score >= 40
                  ? { text: 'Avanzando', cls: 'text-amber-300 bg-amber-500/15' }
                  : { text: 'Inicial', cls: 'text-slate-300 bg-slate-800' };
            return (
              <div
                key={item.id}
                className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-xs"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-semibold text-white">{item.label}</span>
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${tier.cls}`}>
                    {item.score}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full bg-sky-500" style={{ width: `${item.score}%` }} />
                </div>
                <div className="mt-1 text-[10px] text-slate-400">
                  Labs {item.labsDone}/{item.labsTotal}
                  {item.examPct !== null ? ` · Test ${item.examPct}%` : ''}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
