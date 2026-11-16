import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X, CornerDownLeft, Sparkles, Check, GitBranch, GitCommit, Users } from 'lucide-react';
import { PROJECTS, Project } from '../data/projects';
import { soundManager } from '../utils/sound';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (p: Project) => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  isOpen,
  onClose,
  onSelectProject
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<Array<{ command?: string; output: React.ReactNode }>>([
    {
      output: (
        <div className="space-y-1 text-gray-300">
          <p className="text-[#D8FF63] font-bold">
            Arin Labs System Shell v2.7.0 (interactive Git &amp; System CLI)
          </p>
          <p className="text-gray-400">
            Type <span className="text-[#D8FF63] font-bold">&quot;help&quot;</span> for commands, or <span className="text-[#D8FF63] font-bold">&quot;list&quot;</span> to view all 28 systems.
          </p>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmd: string) => {
    soundManager.playClick();
    const trimmed = cmd.trim().toLowerCase();

    if (!trimmed) return;

    let output: React.ReactNode = null;

    if (trimmed === 'help') {
      output = (
        <div className="space-y-1 text-xs text-gray-300 font-mono">
          <p className="text-[#D8FF63] font-bold">Available Commands:</p>
          <p><span className="text-white font-bold w-36 inline-block">list / ls</span> : Display all 28 system dossiers</p>
          <p><span className="text-white font-bold w-36 inline-block">inspect [name]</span> : Open full 5-chapter dossier modal (e.g. inspect mimir)</p>
          <p><span className="text-white font-bold w-36 inline-block">git log [name]</span> : View visual evolutionary Git commit graph (e.g. git log mimir)</p>
          <p><span className="text-white font-bold w-36 inline-block">contributors [name]</span> : View engineering author roster &amp; commit shares</p>
          <p><span className="text-white font-bold w-36 inline-block">benchmark</span> : Run simulated microservice latency benchmark</p>
          <p><span className="text-white font-bold w-36 inline-block">stats</span> : View global engineering metrics</p>
          <p><span className="text-white font-bold w-36 inline-block">clear</span> : Clear terminal output</p>
          <p><span className="text-white font-bold w-36 inline-block">exit</span> : Close terminal</p>
        </div>
      );
    } else if (trimmed === 'list' || trimmed === 'ls') {
      output = (
        <div className="space-y-1 text-xs font-mono">
          <p className="text-[#D8FF63] font-bold">Cataloged Systems (28 Projects):</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
            {PROJECTS.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  onSelectProject(p);
                  onClose();
                }}
                className="cursor-pointer hover:text-[#D8FF63] flex items-center justify-between pr-4 py-0.5"
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span className="text-[#8355F7] font-bold">➔</span>
                  <span className="font-bold text-white">{p.name}</span>
                  <span className="text-gray-500 text-[10px]">({p.gitJourney.totalCommits}c)</span>
                </div>
                <span className="text-gray-500 text-[10px] shrink-0 font-mono">{p.category}</span>
              </div>
            ))}
          </div>
        </div>
      );
    } else if (trimmed.startsWith('git log ') || trimmed.startsWith('log ')) {
      const targetName = trimmed.replace(/^(git log|log)\s+/, '').trim();
      const match = PROJECTS.find(p => p.id.includes(targetName) || p.name.toLowerCase().includes(targetName));

      if (match) {
        output = (
          <div className="space-y-2 text-xs font-mono p-3 rounded bg-white/5 border border-white/10">
            <p className="text-[#D8FF63] font-bold">
              * Commit Graph for {match.name} (branch: {match.gitJourney.defaultBranch})
            </p>
            <div className="space-y-2 pt-1">
              {match.gitJourney.commits.map((c) => (
                <div key={c.hash} className="pl-3 border-l-2 border-[#8355F7]">
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-[#D8FF63] font-bold">{c.shortHash}</span>
                    <span>-</span>
                    <span className="text-cyan-300">{c.author}</span>
                    <span className="text-gray-500 text-[10px]">({c.date})</span>
                    <span className="text-[10px] bg-white/10 px-1 rounded">{c.journeyPhase}</span>
                  </div>
                  <p className="text-gray-200 font-semibold">{c.message}</p>
                  <p className="text-[11px] text-gray-400 italic">Impact: {c.technicalSignificance}</p>
                </div>
              ))}
            </div>
          </div>
        );
      } else {
        output = <p className="text-rose-400 text-xs font-mono">Project &quot;{targetName}&quot; not found. Type &quot;list&quot; to see valid project IDs.</p>;
      }
    } else if (trimmed.startsWith('contributors ') || trimmed.startsWith('authors ')) {
      const targetName = trimmed.replace(/^(contributors|authors)\s+/, '').trim();
      const match = PROJECTS.find(p => p.id.includes(targetName) || p.name.toLowerCase().includes(targetName));

      if (match) {
        output = (
          <div className="space-y-2 text-xs font-mono p-3 rounded bg-white/5 border border-white/10">
            <p className="text-[#D8FF63] font-bold">
              Contributors &amp; Authors for {match.name}:
            </p>
            <div className="space-y-1.5 pt-1">
              {match.gitJourney.contributors.map((c) => (
                <div key={c.handle} className="flex items-start justify-between gap-4 py-1 border-b border-white/5">
                  <div>
                    <span className="text-white font-bold">{c.name}</span>{' '}
                    <span className="text-purple-300">(@{c.handle})</span>
                    <div className="text-[11px] text-gray-400">{c.role} · {c.primaryFocus}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[#D8FF63] font-bold">{c.contributionPercentage}%</span>
                    <div className="text-[10px] text-gray-500">{c.commitsCount} commits</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      } else {
        output = <p className="text-rose-400 text-xs font-mono">Project &quot;{targetName}&quot; not found. Type &quot;list&quot; to see valid project IDs.</p>;
      }
    } else if (trimmed.startsWith('inspect ') || trimmed.startsWith('cat ')) {
      const targetName = trimmed.replace(/^(inspect|cat)\s+/, '').trim();
      const match = PROJECTS.find(p => p.id.includes(targetName) || p.name.toLowerCase().includes(targetName));

      if (match) {
        output = (
          <div className="space-y-1 text-xs text-gray-200 p-2.5 rounded bg-white/5 border border-white/10 font-mono">
            <p className="text-[#D8FF63] font-bold text-sm">[{match.name.toUpperCase()} DOSSIER OPENED]</p>
            <p className="text-purple-300 italic">&quot;{match.inceptionPrompt}&quot;</p>
            <p><span className="text-gray-400">Bottleneck:</span> {match.theHurdle.bottleneck}</p>
            <p><span className="text-emerald-400 font-bold">Breakthrough:</span> {match.theHurdle.thePivot}</p>
            <p><span className="text-gray-400">Git Head:</span> <span className="text-[#D8FF63]">{match.gitJourney.lastCommitHash}</span> on {match.gitJourney.defaultBranch} ({match.gitJourney.totalCommits} commits)</p>
            <p><span className="text-gray-400">Source:</span> <span className="text-cyan-400">{match.githubUrl}</span></p>
          </div>
        );
        onSelectProject(match);
      } else {
        output = <p className="text-rose-400 text-xs font-mono">Project &quot;{targetName}&quot; not found. Type &quot;list&quot; to see valid names.</p>;
      }
    } else if (trimmed === 'benchmark') {
      output = (
        <div className="space-y-1 text-xs font-mono text-gray-300">
          <p className="text-[#D8FF63] font-bold">Running Telemetry Benchmark Matrix across 28 Systems...</p>
          <p className="text-gray-400">Node [MIMIR-Inference]: <span className="text-emerald-400">&lt; 18.0ms</span> [PASS]</p>
          <p className="text-gray-400">Node [AlgoFight-WebSocket]: <span className="text-emerald-400">11.8ms</span> [PASS]</p>
          <p className="text-gray-400">Node [CampusGate-YOLOv8]: <span className="text-emerald-400">38.0ms</span> [PASS]</p>
          <p className="text-gray-400">Node [RepoLens-AST-Parse]: <span className="text-emerald-400">400ms / 100k AST Nodes</span> [PASS]</p>
          <p className="text-[#D8FF63] font-bold pt-1">All 28 system pipelines operational. Average latency: 16.4ms.</p>
        </div>
      );
    } else if (trimmed === 'stats') {
      output = (
        <div className="text-xs space-y-1 text-gray-300 font-mono">
          <p className="text-[#D8FF63] font-bold">Arin Labs Global Archive Stats:</p>
          <p>• Documented Systems: 28 discrete software architectures</p>
          <p>• Total GitHub Repositories Cataloged: 36 repositories</p>
          <p>• Tracked Git Commits: 850+ commits across evolutionary phases</p>
          <p>• Peak Concurrent Users Tested: 500+ (AlgoFight duel arena)</p>
          <p>• Maximum AST Nodes Visualized: 50,000+ (RepoLens &amp; CBCT)</p>
          <p>• Hackathon Marathon Honors: 4x Victor &amp; Finalist (Odoo, Offline Mesh, etc.)</p>
        </div>
      );
    } else if (trimmed === 'clear') {
      setHistory([]);
      return;
    } else if (trimmed === 'exit' || trimmed === 'quit') {
      onClose();
      return;
    } else {
      output = (
        <p className="text-rose-400 text-xs font-mono">
          Command not found: &quot;{trimmed}&quot;. Type <span className="text-[#D8FF63]">&quot;help&quot;</span> for valid commands.
        </p>
      );
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#0F0F0F] border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[520px]">
        {/* Terminal Titlebar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#181818] border-b border-white/10 select-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={onClose} />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-mono text-xs text-gray-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#D8FF63]" />
              arin-labs-cli ~ zsh (28 systems online)
            </span>
          </div>
          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Terminal Output */}
        <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-3 scrollbar-thin scrollbar-thumb-white/10">
          {history.map((item, index) => (
            <div key={index} className="space-y-1">
              {item.command && (
                <div className="flex items-center gap-2 text-[#D8FF63]">
                  <span>arin@labs:~$</span>
                  <span className="text-white font-bold">{item.command}</span>
                </div>
              )}
              {item.output}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Field */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(inputVal);
          }}
          className="flex items-center gap-2 px-4 py-3 bg-[#141414] border-t border-white/10 font-mono text-xs"
        >
          <span className="text-[#D8FF63] font-bold">arin@labs:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'list', 'git log mimir', or 'inspect campusgate'..."
            className="flex-1 bg-transparent text-white focus:outline-none placeholder-gray-600 font-mono"
          />
          <button type="submit" className="text-gray-500 hover:text-[#D8FF63] transition-colors">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
