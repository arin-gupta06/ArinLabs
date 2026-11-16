import React, { useEffect, useState } from 'react';
import { Terminal, Activity, Pause, Play, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface TelemetryEvent {
  id: number;
  time: string;
  source: string;
  message: string;
  metric: string;
  type: 'ai' | 'backend' | 'vision' | 'ast';
}

const INITIAL_EVENTS: TelemetryEvent[] = [
  { id: 1, time: '11:54:02', source: 'MIMIR', message: 'Localized attention vector embedding refreshed (1,536 dims)', metric: '14ms', type: 'ai' },
  { id: 2, time: '11:54:08', source: 'AlgoFight', message: 'Hardened Docker container runner #402 recycled with 0 exit code', metric: '82ms', type: 'backend' },
  { id: 3, time: '11:54:15', source: 'RepoLens', message: 'AST dependency graph constructed: 48,120 nodes analyzed', metric: '1.2s', type: 'ast' },
  { id: 4, time: '11:54:22', source: 'CampusGate', message: 'Edge RTSP OCR extraction matched vehicle plate [KA-01-AR-2026]', metric: '38ms', type: 'vision' },
  { id: 5, time: '11:54:29', source: 'AetherOS', message: 'Chaos engineering network partition simulated across 12 nodes', metric: '91% Resilient', type: 'backend' },
  { id: 6, time: '11:54:35', source: 'CBCT', message: 'WebGL topographical mesh terrain generated for 10,200 Git commits', metric: '60 FPS', type: 'ast' },
];

export const LiveTelemetryStream: React.FC = () => {
  const [events, setEvents] = useState<TelemetryEvent[]>(INITIAL_EVENTS);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];

      const pool = [
        { source: 'MIMIR', message: 'Real-time telemetry event trace digested into sliding context window', metric: '16ms', type: 'ai' as const },
        { source: 'AlgoFight', message: 'WebSocket dual-client keystroke sync broadcast completed', metric: '11ms', type: 'backend' as const },
        { source: 'RepoLens', message: 'Pull request architectural drift scored: zero circular import warnings', metric: '24ms', type: 'ast' as const },
        { source: 'CampusGate', message: 'YOLOv8 vehicle bounding box confidence threshold passed (0.982)', metric: '42ms', type: 'vision' as const },
        { source: 'AetherOS', message: 'Simulated queue backpressure cleared without retry amplification', metric: '0% Drop', type: 'backend' as const },
        { source: 'ChronOS', message: 'Statutory legal section cross-reference validated against RTI circular', metric: '96% Match', type: 'ai' as const },
        { source: 'GuardianAI', message: 'DOM credential input mutation scanned and isolated in background worker', metric: '<2ms', type: 'vision' as const },
      ];

      const chosen = pool[Math.floor(Math.random() * pool.length)];

      const newEvent: TelemetryEvent = {
        id: Date.now(),
        time: timeStr,
        source: chosen.source,
        message: chosen.message,
        metric: chosen.metric,
        type: chosen.type,
      };

      setEvents((prev) => [newEvent, ...prev.slice(0, 5)]);
    }, 2800);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="w-full rounded-flst-xl bg-black dark:bg-[#111111] border border-white/10 p-4 font-mono text-xs text-white shadow-2xl relative overflow-hidden">
      {/* Top Console Bar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D8FF63] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D8FF63]"></span>
          </span>
          <span className="font-bold text-[#D8FF63] uppercase tracking-wider">
            Live System Telemetry Stream
          </span>
          <span className="text-gray-500 hidden sm:inline">· 12 Active Nodes</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-gray-500 text-[10px] hidden md:inline">
            Sub-18ms Event Loop
          </span>
          <button
            onClick={() => {
              soundManager.playClick();
              setIsPaused(!isPaused);
            }}
            className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-gray-300 text-[10px] transition-colors"
          >
            {isPaused ? <Play className="w-3 h-3 text-[#D8FF63]" /> : <Pause className="w-3 h-3" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>
        </div>
      </div>

      {/* Dynamic Animated Event Feed */}
      <div className="space-y-2">
        {events.map((evt, idx) => (
          <div
            key={evt.id}
            className={`flex items-start justify-between gap-3 p-2 rounded transition-all duration-300 ${
              idx === 0
                ? 'bg-white/10 text-white border-l-2 border-[#D8FF63]'
                : 'text-gray-400 opacity-80'
            }`}
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <span className="text-gray-500 text-[10px] shrink-0">{evt.time}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                  evt.type === 'ai'
                    ? 'bg-[#8355F7]/30 text-purple-300'
                    : evt.type === 'vision'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : evt.type === 'ast'
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'bg-[#D8FF63]/20 text-[#D8FF63]'
                }`}
              >
                {evt.source}
              </span>
              <span className="truncate text-xs text-gray-300">{evt.message}</span>
            </div>

            <span className="shrink-0 font-bold text-[11px] text-[#D8FF63] bg-black/40 px-2 py-0.5 rounded">
              {evt.metric}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

