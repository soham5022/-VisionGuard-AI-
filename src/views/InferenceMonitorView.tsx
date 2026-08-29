import React from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  Radio, 
  Activity, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Play, 
  Pause, 
  Sliders, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface InferenceMonitorViewProps {
  onNavigate: (view: string) => void;
}

export const InferenceMonitorView: React.FC<InferenceMonitorViewProps> = ({ onNavigate }) => {
  const { 
    currentScenario, 
    inferenceLogs, 
    isStreamingLive, 
    setIsStreamingLive, 
    streamingSpeed, 
    setStreamingSpeed, 
    telemetryStats,
    setSelectedEvidenceSample,
    samples
  } = useAudit();

  const handleInspectInferenceLog = (log: typeof inferenceLogs[0]) => {
    const match = samples.find(s => s.classLabel === log.prediction) || samples[0];
    setSelectedEvidenceSample(match);
    onNavigate('evidence');
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-emerald uppercase tracking-widest font-semibold">
            <Radio className="w-4 h-4" />
            <span>Live Inference Integrity Stream</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Real-Time Edge &amp; Cloud Inference Monitor
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Continuous anomaly scoring on live prediction frames, latency profiling, and dynamic confidence bounds.
          </p>
        </div>

        {/* Stream Controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsStreamingLive(!isStreamingLive)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition shadow-md ${
              isStreamingLive 
                ? 'bg-vg-emerald text-vg-void shadow-vg-emerald/20 hover:bg-emerald-400' 
                : 'bg-vg-card text-vg-muted border border-vg-border hover:text-white'
            }`}
          >
            {isStreamingLive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isStreamingLive ? 'STREAMING ACTIVE' : 'STREAM PAUSED'}</span>
          </button>

          <select
            value={streamingSpeed}
            onChange={(e) => setStreamingSpeed(+e.target.value)}
            className="bg-vg-void border border-vg-border/60 text-xs text-vg-text font-mono px-3 py-2 rounded-xl focus:outline-none focus:border-vg-cyan"
          >
            <option value={4000}>Speed: 1x (4s)</option>
            <option value={2000}>Speed: 2x (2s)</option>
            <option value={1000}>Speed: 4x (1s)</option>
          </select>
        </div>
      </div>

      {/* 6 Real-Time Telemetry Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono">
        <div className="bg-vg-card/80 p-4 rounded-xl border border-vg-border/60">
          <div className="text-[10px] text-vg-muted flex items-center justify-between">
            <span>Requests / min</span>
            <Activity className="w-3.5 h-3.5 text-vg-cyan" />
          </div>
          <div className="text-xl font-bold text-white mt-1">
            {telemetryStats.requestsPerMin.toLocaleString()}
          </div>
        </div>

        <div className="bg-vg-card/80 p-4 rounded-xl border border-vg-border/60">
          <div className="text-[10px] text-vg-muted flex items-center justify-between">
            <span>Avg Latency</span>
            <Clock className="w-3.5 h-3.5 text-vg-blue" />
          </div>
          <div className="text-xl font-bold text-vg-cyan mt-1">
            {telemetryStats.avgLatencyMs} ms
          </div>
        </div>

        <div className="bg-vg-card/80 p-4 rounded-xl border border-vg-border/60">
          <div className="text-[10px] text-vg-muted flex items-center justify-between">
            <span>Mean Confidence</span>
            <ShieldCheck className="w-3.5 h-3.5 text-vg-emerald" />
          </div>
          <div className="text-xl font-bold text-vg-emerald mt-1">
            {telemetryStats.meanConfidence}%
          </div>
        </div>

        <div className="bg-vg-card/80 p-4 rounded-xl border border-vg-border/60">
          <div className="text-[10px] text-vg-muted flex items-center justify-between">
            <span>Anomaly Rate</span>
            <AlertTriangle className="w-3.5 h-3.5 text-vg-amber" />
          </div>
          <div className="text-xl font-bold text-vg-amber mt-1">
            {telemetryStats.anomalyRate}%
          </div>
        </div>

        <div className="bg-vg-card/80 p-4 rounded-xl border border-vg-border/60">
          <div className="text-[10px] text-vg-muted flex items-center justify-between">
            <span>Model Hash</span>
            <Cpu className="w-3.5 h-3.5 text-vg-cyan" />
          </div>
          <div className="text-xs font-bold text-vg-cyan mt-2 truncate">
            {currentScenario.modelMeta.sha256Hash.slice(0, 8)}...
          </div>
        </div>

        <div className="bg-vg-card/80 p-4 rounded-xl border border-vg-border/60">
          <div className="text-[10px] text-vg-muted flex items-center justify-between">
            <span>Runtime Status</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-vg-emerald" />
          </div>
          <div className="text-xs font-bold text-vg-emerald mt-2 uppercase">
            {telemetryStats.runtimeStatus}
          </div>
        </div>
      </div>

      {/* Live Activity Graph: Rolling Latency & Anomaly Trend */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Live Latency &amp; Anomaly Activity Time-Series</h3>
            <p className="text-[11px] text-vg-muted">Real-time latency fluctuation (ms) with anomaly detection events</p>
          </div>
          <span className="text-[10px] font-mono bg-vg-void px-2 py-1 rounded text-vg-cyan border border-vg-border flex items-center">
            <span className="relative flex h-2 w-2 mr-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vg-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-vg-cyan"></span>
            </span>
            Rolling 6-Window Window
          </span>
        </div>

        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={telemetryStats.rollingLatency} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="latencyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#94A3B8" tick={{ fontSize: 10 }} />
              <YAxis stroke="#94A3B8" tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }} />
              <Area type="monotone" dataKey="latency" name="Latency (ms)" stroke="#06B6D4" fillOpacity={1} fill="url(#latencyGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Live Scrolling Inference Table */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Live Inference Stream Log</h3>
            <p className="text-xs text-vg-muted">
              Auto-updating real-time inference telemetry with per-frame anomaly detection
            </p>
          </div>
          <span className="text-xs font-mono text-vg-muted">
            Buffer: {inferenceLogs.length} frames
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-mono">
            <thead>
              <tr className="border-b border-vg-border/60 bg-vg-void/40 text-vg-muted">
                <th className="py-3 px-3">Timestamp</th>
                <th className="py-3 px-3">Input ID</th>
                <th className="py-3 px-3">Prediction</th>
                <th className="py-3 px-3">Confidence</th>
                <th className="py-3 px-3">Latency</th>
                <th className="py-3 px-3">Integrity Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-vg-border/30">
              {inferenceLogs.map((log) => (
                <tr key={log.id} className="hover:bg-vg-surface-hover/40 transition">
                  <td className="py-2.5 px-3 text-vg-muted">
                    {log.timestamp}
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-vg-cyan">
                    {log.inputId}
                  </td>
                  <td className="py-2.5 px-3 font-sans font-medium text-white">
                    {log.prediction}
                  </td>
                  <td className={`py-2.5 px-3 font-bold ${
                    log.confidence < 0.60 ? 'text-vg-rose' : 'text-vg-emerald'
                  }`}>
                    {(log.confidence * 100).toFixed(1)}%
                  </td>
                  <td className={`py-2.5 px-3 ${
                    log.latencyMs > 100 ? 'text-vg-amber' : 'text-slate-300'
                  }`}>
                    {log.latencyMs} ms
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] flex items-center w-max space-x-1 ${
                      log.status === 'ANOMALY' ? 'bg-vg-rose/20 text-vg-rose border border-vg-rose/40' :
                      log.status === 'OUTLIER' ? 'bg-vg-amber/20 text-vg-amber border border-vg-amber/40' :
                      'bg-vg-emerald/20 text-vg-emerald border border-vg-emerald/40'
                    }`}>
                      {log.status === 'VERIFIED' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          <span>✓ Verified</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-3 h-3" />
                          <span>⚠ {log.status}</span>
                        </>
                      )}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-sans">
                    <button
                      onClick={() => handleInspectInferenceLog(log)}
                      className="bg-vg-card hover:bg-vg-cyan hover:text-vg-void text-vg-cyan border border-vg-cyan/30 px-2.5 py-1 rounded text-xs transition"
                    >
                      Examine
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
