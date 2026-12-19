import type { LabSummary } from '../types';
import { CLOUD_CERT_LABS } from './labsCloudCerts';
import { CLOUD_NATIVE_LABS } from './labsCloudNative';
import { DEVOPS_LABS } from './labsDevOps';
import { ENTERPRISE_EXTRA_LABS } from './labsEnterpriseExtra';
import { EXTRA_LINUX_LABS } from './labsExtra';
import { LINUX_LABS, type WebLabDefinition } from './labsLinux';
import { LPIC3_LABS } from './labsLpic3';
import { PROGRAMMING_EXTRA_LABS } from './labsProgrammingExtra';
import { LINUX_SERVER_LABS } from './labsServers';
import { WINDOWS_LABS, type WebWindowsLabDefinition } from './labsWindows';
import { EXTRA_WINDOWS_LABS } from './labsWindowsExtra';

export type AnyWebLab = WebLabDefinition | WebWindowsLabDefinition;

export const LABS: AnyWebLab[] = [
  ...LINUX_LABS,
  ...EXTRA_LINUX_LABS,
  ...DEVOPS_LABS,
  ...LPIC3_LABS,
  ...CLOUD_CERT_LABS,
  ...CLOUD_NATIVE_LABS,
  ...LINUX_SERVER_LABS,
  ...ENTERPRISE_EXTRA_LABS,
  ...PROGRAMMING_EXTRA_LABS,
  ...WINDOWS_LABS,
  ...EXTRA_WINDOWS_LABS,
];

export function toLabSummary(lab: AnyWebLab): LabSummary {
  return {
    id: lab.id,
    title: lab.title,
    track: lab.track,
    lpicObjective: lab.lpicObjective,
    environment: lab.environment,
    difficulty: lab.difficulty,
    estimatedMinutes: lab.estimatedMinutes,
    programmingLanguage: lab.programmingLanguage,
    defaultScriptPath: lab.defaultScriptPath,
    starterScript: lab.starterScript,
    theory: lab.theory,
    mission: lab.mission,
    objectives: lab.objectives,
    hints: lab.hints,
  };
}
