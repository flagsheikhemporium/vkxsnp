// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface HealthResponse {
  status: 'ok';
  service: string;
  phase: number;
  oandaConfigured: boolean;
  oandaEnv: 'practice' | 'live';
  dbConfigured?: boolean;
  dbConnected?: boolean;
  timestamp: string;
}
