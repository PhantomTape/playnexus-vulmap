export interface VulmapResult {
  id: string;
  target: string;
  scanType: 'online' | 'local';
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: VulmapVulnerability[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface VulmapVulnerability {
  id: string;
  name: string;
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  cve?: string;
  cvss?: number;
  affectedVersion?: string;
  fixedVersion?: string;
  references?: string[];
  timestamp: Date;
}

export interface VulmapOptions {
  target: string;
  scanType?: 'online' | 'local';
  service?: string;
  version?: string;
  timeout?: number;
  verbose?: boolean;
}

