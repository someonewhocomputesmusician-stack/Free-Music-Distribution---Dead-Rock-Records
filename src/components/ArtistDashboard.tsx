import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Music, 
  MapPin, 
  Laptop, 
  Globe, 
  Smartphone, 
  ChevronRight,
  Flame,
  Zap,
  Play,
  RotateCcw,
  Plus
} from 'lucide-react';
import { MusicRelease, StreamMetric, MetricSummary } from '../types';
import { COUNTRIES, SUPPORTED_STORES } from '../data';

interface ArtistDashboardProps {
  releases: MusicRelease[];
  summary: MetricSummary;
  metrics: StreamMetric[];
  onOpenReleaseWizard: () => void;
}

export function ArtistDashboard({ releases, summary, metrics, onOpenReleaseWizard }: ArtistDashboardProps) {
  const [platformFilter, setPlatformFilter] = useState<'All' | string>('All');
  const [liveStreamIncrement, setLiveStreamIncrement] = useState(0);
  const [liveRevenueIncrement, setLiveRevenueIncrement] = useState(0);
  const [tickerEvents, setTickerEvents] = useState<string[]>([]);

  // Simulate a live stream ticking updates to show 2026 real-time distribution power
  useEffect(() => {
    // Seed default events
    setTickerEvents([
      "🎧 Standard User in Japan streamed 'Rusty Crown' on Spotify",
      "🍏 User in United Kingdom played 'Bury the Sunset' on Apple Music",
      "🎵 TikTok creator in United States used 'Neon Epitaph' backing track",
    ]);

    const tickInterval = setInterval(() => {
      // Simulate random stream inflow
      const randomCountAdded = Math.floor(1 + Math.random() * 5);
      const royaltyValue = Number((randomCountAdded * 0.0042).toFixed(5));

      setLiveStreamIncrement(prev => prev + randomCountAdded);
      setLiveRevenueIncrement(prev => prev + royaltyValue);

      // Generate a new random ticker event
      const trackOptions = releases.length > 0 ? releases.flatMap(r => r.tracks.map(t => ({ title: t.title, band: r.primaryArtist }))) : [{ title: 'Rusty Crown', band: 'The Cemetery Club' }];
      const countryOptions = COUNTRIES;
      const storeOptions = SUPPORTED_STORES;

      const randomTrack = trackOptions[Math.floor(Math.random() * trackOptions.length)];
      const randomCountry = countryOptions[Math.floor(Math.random() * countryOptions.length)];
      const randomStore = storeOptions[Math.floor(Math.random() * storeOptions.length)];

      const newEvent = `${randomStore.logo} User in ${randomCountry.name} is streaming '${randomTrack.title}' by ${randomTrack.band} on ${randomStore.name}`;
      
      setTickerEvents(prev => [newEvent, ...prev.slice(0, 4)]);
    }, 4500);

    return () => clearInterval(tickInterval);
  }, [releases]);

  // Calculations for custom SVG line chart
  // Group metrics by day for our line graph
  const groupedByDate: { [key: string]: { streams: number; revenue: number } } = {};
  
  metrics.forEach(metric => {
    if (platformFilter !== 'All' && metric.platform !== platformFilter) return;
    
    if (!groupedByDate[metric.date]) {
      groupedByDate[metric.date] = { streams: 0, revenue: 0 };
    }
    groupedByDate[metric.date].streams += metric.streams;
    groupedByDate[metric.date].revenue += metric.revenue;
  });

  const chartData = Object.entries(groupedByDate)
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, val]) => ({
      date: date.slice(5), // Keep only "MM-DD"
      streams: val.streams,
      revenue: val.revenue
    }));

  // Find max streams for scaling coordinates
  const maxStreamsValue = Math.max(...chartData.map(d => d.streams), 8000) * 1.1;
  const minStreamsValue = Math.min(...chartData.map(d => d.streams), 0);

  // Group metrics by platform for vertical bars
  const platformGroup: { [key: string]: number } = {};
  metrics.forEach(m => {
    platformGroup[m.platform] = (platformGroup[m.platform] || 0) + m.streams;
  });
  const totalStreamsForShare = Object.values(platformGroup).reduce((a, b) => a + b, 1);
  const platformShares = Object.entries(platformGroup)
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / totalStreamsForShare) * 100)
    }))
    .sort((a, b) => b.count - a.count);

  // Group metrics by country
  const countryGroup: { [key: string]: number } = {};
  metrics.forEach(m => {
    countryGroup[m.country] = (countryGroup[m.country] || 0) + m.streams;
  });
  const countryShares = Object.entries(countryGroup)
    .map(([name, count]) => ({
      name,
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5); // top 5 countries

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-zinc-100 font-sans space-y-8">
      
      {/* Dynamic Live Listeners Event Banner ticker */}
      <div className="bg-zinc-950/60 rounded-xl border border-zinc-900 shadow p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
          <span className="text-[10px] font-mono tracking-widest text-red-500 font-bold uppercase">
            Live Global Store Dispatcher
          </span>
        </div>
        <div className="flex-1 overflow-hidden h-6 relative">
          <div className="absolute inset-y-0 left-0 text-xs text-zinc-400 font-medium truncate flex items-center transition-all duration-500 ease-in-out">
            {tickerEvents[0] || "Awaiting first telemetry wave..."}
          </div>
        </div>
        <div className="hidden md:flex items-center gap-3 shrink-0 text-[10px] font-mono font-bold text-zinc-500 uppercase">
          <span>Simulation Speed: Active</span>
        </div>
      </div>

      {/* Main Statistics Core summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Streams metric */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 hover:border-red-900/40 relative overflow-hidden transition-all group">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] rounded-full bg-red-950/5 blur-[40px] pointer-events-none" />
          
          <div className="flex items-center justify-between mb-3 text-xs font-mono font-bold text-zinc-500 uppercase">
            <span>Aggregated Streams</span>
            <Users className="w-4.5 h-4.5 text-zinc-400 group-hover:text-red-500 transition-colors" />
          </div>
          
          <div className="space-y-1">
            <h2 className="text-3xl font-black text-neutral-50 tracking-tight font-mono">
              {(summary.totalStreams + liveStreamIncrement).toLocaleString()}
            </h2>
            <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              <span>+Live Active Listener Streams</span>
            </div>
          </div>
        </div>

        {/* Estimated Revenue */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 hover:border-red-900/40 relative overflow-hidden transition-all group">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] rounded-full bg-red-950/5 blur-[40px] pointer-events-none" />
          
          <div className="flex items-center justify-between mb-3 text-xs font-mono font-bold text-zinc-500 uppercase">
            <span>Cumulative Royalties</span>
            <DollarSign className="w-4.5 h-4.5 text-zinc-400 group-hover:text-red-500 transition-colors" />
          </div>
          
          <div className="space-y-1">
            <h2 className="text-3xl font-black text-neutral-50 tracking-tight font-mono">
              ${(summary.totalEarnings + liveRevenueIncrement).toFixed(2)}
            </h2>
            <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-tighter">100% Splits Disbursed</div>
          </div>
        </div>

        {/* Available Withdrawal */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 hover:border-red-900/40 relative overflow-hidden transition-all group">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] rounded-full bg-red-950/5 blur-[40px] pointer-events-none" />
          
          <div className="flex items-center justify-between mb-3 text-xs font-mono font-bold text-zinc-500 uppercase">
            <span>Available Balance</span>
            <span className="text-[10px] text-red-500 font-mono font-extrabold uppercase bg-red-950/30 border border-red-900/30 px-1 py-0.5 rounded">Secure</span>
          </div>
          
          <div className="space-y-1">
            <h2 className="text-3xl font-black text-neutral-50 tracking-tight font-mono">
              ${summary.balanceAvailable.toFixed(2)}
            </h2>
            <div className="text-[10px] font-mono text-zinc-500 uppercase">Standard payout threshold ready</div>
          </div>
        </div>

        {/* Distributed Tracks Catalog count */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 hover:border-red-900/40 relative overflow-hidden transition-all group">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] rounded-full bg-red-950/5 blur-[40px] pointer-events-none" />
          
          <div className="flex items-center justify-between mb-3 text-xs font-mono font-bold text-zinc-500 uppercase">
            <span>Active Catalogs</span>
            <Music className="w-4.5 h-4.5 text-zinc-400 group-hover:text-red-500 transition-colors" />
          </div>
          
          <div className="space-y-1">
            <h2 className="text-3xl font-black text-neutral-50 tracking-tight font-mono">
              {releases.length} Release{releases.length > 1 ? 's' : ''}
            </h2>
            <button
              onClick={onOpenReleaseWizard}
              id="btn-upload-direct-dash"
              className="px-2 py-0.5 mt-0.5 rounded bg-zinc-900 border border-zinc-800 text-red-500 hover:text-red-400 text-[10px] font-semibold font-mono uppercase transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Distribute New</span>
            </button>
          </div>
        </div>

      </div>

      {/* Analytics Visualization Section (SVG-based path chart + Platform breakdown) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Interactive Custom SVG Line Chart */}
        <div className="lg:col-span-2 bg-zinc-950 rounded-2xl border border-zinc-900 p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-400">Streaming Playback Velocity</h3>
              <p className="text-[11px] text-zinc-500 mt-0.5 font-medium">Daily aggregate play counts calculated worldwide.</p>
            </div>

            {/* Filter platform Selector dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-zinc-550 uppercase">Filter Outlet</span>
              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded bg-zinc-900 border border-zinc-850 text-zinc-200 focus:outline-none text-xs"
              >
                <option value="All">All DSPs</option>
                <option value="Spotify">Spotify</option>
                <option value="Apple Music">Apple Music</option>
                <option value="TikTok">TikTok</option>
                <option value="YouTube">YouTube Music</option>
                <option value="Amazon">Amazon Music</option>
              </select>
            </div>
          </div>

          {/* SVG Canvas Line Graph */}
          <div className="flex-1 w-full min-h-[220px] relative mt-4">
            {chartData.length > 0 ? (
              <svg 
                className="w-full h-full overflow-visible" 
                viewBox="0 0 500 200" 
                preserveAspectRatio="none"
              >
                {/* Grid Lines */}
                <line x1="0" y1="40" x2="500" y2="40" stroke="#1f2937" strokeWidth="1" strokeDasharray="3" />
                <line x1="0" y1="100" x2="500" y2="100" stroke="#1f2937" strokeWidth="1" strokeDasharray="3" />
                <line x1="0" y1="160" x2="500" y2="160" stroke="#1f2937" strokeWidth="1" strokeDasharray="3" />
                
                {/* Drawing line path */}
                {(() => {
                  const points = chartData.map((d, index) => {
                    const x = (index / (chartData.length - 1)) * 500;
                    // Scale streams to Y coordinate (0-200px space, 10px margin top/bottom)
                    const normalizedValue = maxStreamsValue - minStreamsValue > 0 ? (d.streams - minStreamsValue) / (maxStreamsValue - minStreamsValue) : 0.5;
                    const y = 180 - (normalizedValue * 150);
                    return { x, y, data: d };
                  });

                  // Build SVG path string with curve hints
                  const pathStr = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
                  const closingPathStr = points.length > 0 
                    ? `${pathStr} L ${points[points.length - 1].x} 190 L ${points[0].x} 190 Z`
                    : '';

                  return (
                    <>
                      {/* Gradient Fill under path */}
                      <defs>
                        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#18181b" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {closingPathStr && (
                        <path d={closingPathStr} fill="url(#chartGlow)" />
                      )}

                      {/* Line Path */}
                      <path 
                        d={pathStr} 
                        fill="none" 
                        stroke="#ef4444" 
                        strokeWidth="3.5" 
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="filter drop-shadow-[0_2px_8px_rgba(239,68,68,0.4)]"
                      />

                      {/* Hot Interactive Dots */}
                      {points.map((p, i) => (
                        <g key={i} className="group/dot cursor-pointer">
                          <circle 
                            cx={p.x} 
                            cy={p.y} 
                            r="5" 
                            fill="#ef4444" 
                            stroke="#18181b" 
                            strokeWidth="2.5" 
                          />
                          {/* Outer Hover Ticker */}
                          <circle 
                            cx={p.x} 
                            cy={p.y} 
                            r="11" 
                            fill="#ef4444" 
                            fillOpacity="0"
                            className="hover:fill-opacity-20 transition-all duration-200"
                          />
                          {/* Individual Stream Tooltip text */}
                          <text 
                            x={Math.max(20, Math.min(480, p.x))} 
                            y={Math.max(20, p.y - 14)} 
                            textAnchor="middle" 
                            fill="#f3f4f6" 
                            className="hidden group-hover/dot:block text-[9px] font-mono font-bold bg-zinc-950 p-2 text-center select-none"
                          >
                            {p.data.streams.toLocaleString()} streams
                          </text>
                        </g>
                      ))}

                      {/* X-axis labels */}
                      {points.map((p, i) => (
                        <text
                          key={`lbl-${i}`}
                          x={p.x}
                          y="196"
                          textAnchor="middle"
                          fill="#4b5563"
                          className="text-[9px] font-mono uppercase font-bold select-none"
                        >
                          {p.data.date}
                        </text>
                      ))}
                    </>
                  );
                })()}
              </svg>
            ) : (
              <div className="flex items-center justify-center h-full text-zinc-500 font-mono text-xs">
                No telemetry matching selected variables.
              </div>
            )}
          </div>
        </div>

        {/* Right Distribution Outlet Shares */}
        <div className="lg:col-span-1 bg-zinc-950 rounded-2xl border border-zinc-900 p-6 space-y-6">
          <div>
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-400">Stream Outlet Shares</h3>
            <p className="text-[11px] text-zinc-550 mt-0.5">Top-performing DSP channels delivering plays.</p>
          </div>

          <div className="space-y-4">
            {platformShares.map((pShare, idx) => {
              // Find matching platform styling or color
              let progressColor = 'bg-red-500';
              if (idx === 1) progressColor = 'bg-zinc-400';
              if (idx === 2) progressColor = 'bg-red-700';

              return (
                <div key={pShare.name} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-zinc-300 font-sans">{pShare.name}</span>
                    <span className="text-zinc-400 font-mono text-[11px] font-bold">
                      {pShare.count.toLocaleString()} ({pShare.percentage}%)
                    </span>
                  </div>
                  {/* Progress bar container */}
                  <div className="h-1.5 rounded-full bg-zinc-900 overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${progressColor}`} 
                      style={{ width: `${pShare.percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map/Country Ticker summary drawer */}
          <div className="pt-6 border-t border-zinc-900 leading-relaxed space-y-3">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">Top Listener Geos</h4>
            <div className="space-y-2">
              {countryShares.map((cntShare, idx) => (
                <div key={cntShare.name} className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400 font-medium flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-zinc-650">#{idx + 1}</span>
                    <span>{cntShare.name}</span>
                  </span>
                  <span className="font-mono text-zinc-400 font-semibold">{cntShare.count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
export default ArtistDashboard;
