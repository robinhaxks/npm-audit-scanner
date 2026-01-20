export enum Severity {
  High = 'High',
  Moderate = 'Moderate',
  Low = 'Low',
  Critical = 'Critical',
}

export interface Vulnerability {
  packageName: string;
  versionRange: string; // The version required by the project (e.g., "^1.2.3")
  title: string;
  severity: Severity;
  cveIds: string[];
  affectedVersions: string;
  patchedIn: string;
  overview: string;
  recommendation: string;
}

export interface AuditReport {
  scanTarget: string; // e.g., "react@latest" or "MyProject (from package.json)"
  vulnerabilities: Vulnerability[];
}
