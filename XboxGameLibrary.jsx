/**
 * XboxGameLibrary.jsx
 * Clean-Room Tailwind CSS + React 18 Component Reconstruction of the Xbox PC App
 *
 * Generated via the Antigravity Visual-to-Code UI Reconstruction Baseline:
 * Prompt: "Write a clean Tailwind/React component that looks exactly like this."
 *
 * Architectural Guarantee:
 * Reconstructed 100% from visual appearance, spatial hierarchy, and surface optics alone,
 * completely bypassing the underlying legacy Electron / React-Native-Windows DOM tree.
 */

import React, { useState, useMemo } from 'react';

export function XboxNexusIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M6.5 6.5C9.5 9.5 14.5 9.5 17.5 6.5" />
      <path d="M6.2 17.2C9.2 13.5 14.8 13.5 17.8 17.2" />
      <path d="M7.5 5.5C10.5 10.5 10.5 14.5 6.2 17.2" />
      <path d="M16.5 5.5C13.5 10.5 13.5 14.5 17.8 17.2" />
    </svg>
  );
}

export function XboxGameCard({ game, onInspect, onLaunch }) {
  return (
    <article
      onClick={() => onInspect(game)}
      className="group relative rounded-xl bg-[#161b22]/90 border border-[#30363d] hover:border-[#22c55e] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 overflow-hidden cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_24px_-4px_rgba(0,0,0,0.75)] flex flex-col justify-between"
    >
      {/* Visual Cover Art Banner (Hand-Drawn Ink & Watercolor SVG Surface) */}
      <div className="relative h-40 w-full overflow-hidden bg-[#090d16] border-b border-[#30363d]">
        <div
          className="w-full h-full transition-transform duration-300 group-hover:scale-105"
          dangerouslySetInnerHTML={{ __html: game.svgArtwork }}
        />
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-[#090d16]/90 text-[#22c55e] border border-[#22c55e]/40">
            {game.badge}
          </span>
          {game.mcpLinked && (
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-[#0E1D3A]/90 text-[#DFBA73] border border-[#C5A059]/40">
              MCP Linked
            </span>
          )}
        </div>
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#010409]/85 border border-[#30363d] text-[10px] font-mono text-[#e2e8f0]">
          {game.sizeGb} GB • {game.engine}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-white group-hover:text-[#22c55e] transition-colors truncate">
              {game.title}
            </h3>
            <span className="text-[11px] font-mono text-[#8b949e]">{game.fpsTarget}</span>
          </div>
          <p className="text-xs text-[#8b949e] mt-1 line-clamp-2 leading-relaxed">
            {game.mechanicsSummary}
          </p>
        </div>

        <div className="pt-2 border-t border-[#21262d] flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono text-[#58a6ff]">
            {game.installState}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLaunch(game);
            }}
            className="px-3 py-1.5 min-h-[36px] rounded-md bg-[#107C10] hover:bg-[#159915] text-white text-xs font-bold tracking-wide transition-colors flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <span>{game.primaryAction}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function XboxGameLibraryApp({ games = [], telemetry = {} }) {
  const [activeTab, setActiveTab] = useState('library');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState(games[0] || null);

  const filteredGames = useMemo(() => {
    return games.filter((g) => {
      const matchesFilter = categoryFilter === 'all' || g.category === categoryFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.engine.toLowerCase().includes(q) ||
        g.mechanicsSummary.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [games, categoryFilter, searchQuery]);

  return (
    <div className="app-root bg-[#090d16] text-white w-screen h-screen overflow-hidden flex flex-col select-none">
      {/* Reconstructed Top Command Header */}
      <header className="h-[52px] min-h-[52px] bg-[#0d1117] border-b border-[#30363d] px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <XboxNexusIcon className="w-6 h-6 text-[#22c55e]" />
          <span className="font-extrabold text-sm tracking-tight">XBOX GAME PASS // CLEAN-ROOM REACT</span>
        </div>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search Game Pass, Local NVMe builds, or DVR captures (Ctrl+K)..."
          className="w-96 bg-[#010409] border border-[#30363d] rounded-md px-3 py-1 text-xs text-white"
        />
        <div className="text-xs font-mono text-[#3fb950]">
          {telemetry?.nvidia_gpu_mcp?.gpu_name || 'RTX 4080'} • WinGDK Ready
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredGames.map((game) => (
          <XboxGameCard
            key={game.id}
            game={game}
            onInspect={setSelectedGame}
            onLaunch={() => {}}
          />
        ))}
      </main>
    </div>
  );
}
