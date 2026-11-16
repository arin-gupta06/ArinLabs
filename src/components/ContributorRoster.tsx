import React from 'react';
import { ExternalLink, GitCommit, Award, Sparkles, Users } from 'lucide-react';
import { ContributorRef } from '../data/projects';
import { soundManager } from '../utils/sound';

interface ContributorRosterProps {
  contributors: ContributorRef[];
  projectName: string;
}

export const ContributorRoster: React.FC<ContributorRosterProps> = ({ contributors, projectName }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
          <Users className="w-3.5 h-3.5 text-[#8355F7] dark:text-[#D8FF63]" />
          <span>Engineering Contributors &amp; Authors</span>
        </div>
        <span className="text-xs font-mono text-gray-400">
          {contributors.length} {contributors.length === 1 ? 'Author' : 'Contributors'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {contributors.map((c) => (
          <div
            key={c.handle}
            className="p-4 rounded-2xl bg-white dark:bg-[#1E1D1D] border border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25 transition-all shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="relative">
                  <img
                    src={c.avatarUrl}
                    alt={c.name}
                    className="w-12 h-12 rounded-full border-2 border-[#8355F7]/30 dark:border-[#D8FF63]/40 object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=8355F7&color=fff`;
                    }}
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#10B981] border-2 border-white dark:border-[#1E1D1D]" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="font-headline font-bold text-base text-[#191818] dark:text-white leading-tight">
                      {c.name}
                    </h5>
                    {c.contributionPercentage >= 50 && (
                      <span className="p-0.5 rounded-full bg-amber-500/10 text-amber-500" title="Core Lead Author">
                        <Award className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                  <a
                    href={c.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => soundManager.playClick()}
                    className="text-xs font-mono text-[#8355F7] dark:text-[#D8FF63] hover:underline inline-flex items-center gap-1"
                  >
                    <span>@{c.handle}</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                  </a>
                </div>
              </div>

              {/* Role Badge */}
              <div className="inline-block px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-black/5 dark:bg-white/10 text-[#191818] dark:text-gray-200 mb-2">
                {c.role}
              </div>

              {/* Primary Focus */}
              <p className="text-xs font-mono text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                <strong className="text-gray-800 dark:text-gray-300">Focus:</strong> {c.primaryFocus}
              </p>
            </div>

            {/* Contribution Stats Bar */}
            <div className="pt-3 border-t border-black/5 dark:border-white/10">
              <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 dark:text-gray-400 mb-1.5">
                <span className="flex items-center gap-1">
                  <GitCommit className="w-3 h-3 text-[#8355F7] dark:text-[#D8FF63]" />
                  <strong>{c.commitsCount}</strong> commits
                </span>
                <span className="font-bold text-[#191818] dark:text-white">
                  {c.contributionPercentage}% share
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8355F7] to-[#D8FF63]"
                  style={{ width: `${c.contributionPercentage}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

