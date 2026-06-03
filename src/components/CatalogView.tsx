import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Search, 
  Filter, 
  Globe, 
  Calendar, 
  FileAudio, 
  Copy, 
  Check, 
  Coins, 
  Radio, 
  CheckCircle,
  HelpCircle,
  ChevronDown,
  Volume2,
  VolumeX
} from 'lucide-react';
import { MusicRelease, Track } from '../types';
import { SUPPORTED_STORES } from '../data';

interface CatalogViewProps {
  releases: MusicRelease[];
}

export function CatalogView({ releases }: CatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedRelease, setSelectedRelease] = useState<MusicRelease | null>(releases[0] || null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // HTML5 Audio Engine States
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioDuration, setAudioDuration] = useState(0);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  // Initialize playback changes
  useEffect(() => {
    if (audioRef.current) {
      if (currentTrack?.audioUrl) {
        audioRef.current.src = currentTrack.audioUrl;
        audioRef.current.load();
        if (isPlaying) {
          audioRef.current.play().catch(() => setIsPlaying(false));
        }
      }
    }
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setPlaybackTime(audio.currentTime);
    const handleDurationChange = () => setAudioDuration(audio.duration || 0);
    const handleEnded = () => {
      setIsPlaying(false);
      setPlaybackTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Sync volume state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Audio actions
  const handlePlayPause = (track: Track) => {
    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !audioRef.current || !audioDuration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    const newTime = percentage * audioDuration;
    audioRef.current.currentTime = newTime;
    setPlaybackTime(newTime);
  };

  const formatDuration = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Helper copy to clipboard
  const handleCopyCode = (text: string, type: 'upc' | 'isrc') => {
    navigator.clipboard.writeText(text);
    setCopiedId(`${type}-${text}`);
    setTimeout(() => setCopiedId(null), 1800);
  };

  // Filtering logic
  const filteredReleases = releases.filter(release => {
    const matchesSearch = 
      release.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      release.primaryArtist.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || release.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-zinc-100 font-sans">
      
      {/* Search and Filters Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-neutral-50">Catalog Releases Cabinet</h2>
          <p className="text-zinc-400 text-xs mt-0.5">Control live metadata codes and distribution pipelines.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-600 w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search release, band, artist..."
              className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-lg border border-zinc-900 bg-zinc-950 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-650 text-xs"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="text-zinc-500 w-4.5 h-4.5 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2.5 rounded-lg border border-zinc-900 bg-zinc-950 text-zinc-200 focus:outline-none text-xs"
            >
              <option value="All">All Statuses</option>
              <option value="Distributed">Distributed</option>
              <option value="Processing">Processing</option>
              <option value="Review Required">Action Required</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Releases List column */}
        <div className="lg:col-span-1 space-y-4 max-h-[500px] overflow-y-auto pr-1">
          {filteredReleases.length === 0 ? (
            <div className="text-center p-8 bg-zinc-950/60 rounded-xl border border-zinc-900/60 text-zinc-500">
              <p className="text-xs font-mono font-medium">No results found matching variables.</p>
            </div>
          ) : (
            filteredReleases.map(release => {
              const isSelected = selectedRelease?.id === release.id;
              return (
                <div
                  key={release.id}
                  onClick={() => setSelectedRelease(release)}
                  className={`p-4 rounded-xl border border-zinc-900/50 cursor-pointer select-none transition-all flex items-center gap-4 ${
                    isSelected 
                      ? 'border-red-600 bg-gradient-to-r from-red-950/20 to-zinc-950 shadow-md' 
                      : 'bg-zinc-950/65 hover:border-zinc-800 hover:bg-neutral-900/40'
                  }`}
                >
                  <img
                    src={release.coverArtUrl}
                    alt={release.title}
                    className="w-12 h-12 rounded bg-zinc-900 object-cover shrink-0 border border-zinc-800"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-bold font-sans text-neutral-50 truncate">{release.title}</h3>
                    <p className="text-[10px] text-zinc-400 font-medium truncate">{release.primaryArtist}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[9px] font-mono uppercase bg-zinc-900 text-zinc-500 border border-zinc-850 px-1 rounded">
                        {release.genre}
                      </span>
                      <span className="text-[9px] font-mono text-zinc-500">
                        {release.tracks.length} track{release.tracks.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>

                  {/* Status Badges */}
                  <div className="shrink-0">
                    {release.status === 'Distributed' ? (
                      <span className="text-[9px] bg-emerald-950/50 text-emerald-400 border border-emerald-900/40 px-1.5 py-0.5 rounded uppercase font-bold font-mono">
                        Active
                      </span>
                    ) : release.status === 'Processing' ? (
                      <span className="text-[9px] bg-amber-950/50 text-amber-400 border border-amber-900/40 px-1.5 py-0.5 rounded uppercase font-bold font-mono animate-pulse">
                        Pending
                      </span>
                    ) : (
                      <span className="text-[9px] bg-red-950/50 text-red-400 border border-red-950/40 px-1.5 py-0.5 rounded uppercase font-bold font-mono">
                        Recall
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Details Panel column */}
        <div className="lg:col-span-2">
          {selectedRelease ? (
            <div className="bg-zinc-950/80 rounded-2xl border border-zinc-900 p-6 sm:p-8 space-y-6 animate-fadeIn">
              
              {/* Release Header Details */}
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <img
                  src={selectedRelease.coverArtUrl}
                  alt={selectedRelease.title}
                  className="w-32 h-32 rounded-xl object-cover bg-zinc-900 shrink-0 border border-zinc-800"
                  referrerPolicy="no-referrer"
                />
                
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-[10px] bg-red-950/50 text-red-500 border border-red-900/30 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
                      EP / Catalog Item
                    </span>
                    <span className="text-zinc-500 text-xs font-mono">• ID: {selectedRelease.id}</span>
                  </div>

                  <h2 className="text-2xl font-black text-neutral-50 tracking-tight leading-none">
                    {selectedRelease.title}
                  </h2>
                  <p className="text-zinc-400 font-sans text-sm font-semibold">{selectedRelease.primaryArtist}</p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-zinc-900 max-w-sm">
                    <div className="flex items-center gap-2 text-xs">
                      <Calendar className="w-4 h-4 text-zinc-600 shrink-0" />
                      <span className="text-zinc-400">Date: <strong className="text-zinc-300 font-semibold">{selectedRelease.releaseDate}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Globe className="w-4 h-4 text-zinc-600 shrink-0" />
                      <span className="text-zinc-400">Genre: <strong className="text-zinc-300 font-semibold">{selectedRelease.genre}</strong></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Codes segment (UPC / ISRC) */}
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-950/40 p-4 rounded-xl border border-zinc-850/80 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Universal Product Code (UPC)</span>
                  <div className="flex items-center justify-between gap-2 bg-zinc-950 p-2 rounded border border-zinc-900">
                    <span className="text-zinc-300 font-mono select-all truncate">{selectedRelease.upc || 'Pending generation...'}</span>
                    {selectedRelease.upc && (
                      <button
                        onClick={() => handleCopyCode(selectedRelease.upc!, 'upc')}
                        className="text-zinc-500 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        {copiedId === `upc-${selectedRelease.upc}` ? (
                          <Check className="w-4.5 h-4.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Live delivery status</span>
                  <div className="flex items-center justify-between gap-2 bg-zinc-950 p-2 rounded border border-zinc-900">
                    <span className="text-zinc-400 font-medium font-mono text-[11px] flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${selectedRelease.status === 'Distributed' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                      {selectedRelease.status === 'Distributed' ? 'Active on all 150 outlets' : 'Awaiting QC Verification'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tracks Listing within details */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">Distribution Tracklist ({selectedRelease.tracks.length})</h3>
                <div className="space-y-2.5">
                  {selectedRelease.tracks.map((track, trackIdx) => {
                    const isCurrentPlaying = currentTrack?.id === track.id && isPlaying;
                    return (
                      <div 
                        key={track.id}
                        className={`p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          currentTrack?.id === track.id 
                            ? 'border-red-900/50 bg-red-950/10' 
                            : 'border-zinc-900 bg-zinc-950/50 hover:bg-neutral-900/30'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {/* Play circle trigger */}
                          <button
                            onClick={() => handlePlayPause(track)}
                            id={`btn-play-${track.id}`}
                            className="w-9 h-9 rounded-full bg-red-600/10 hover:bg-red-600 border border-red-500/20 hover:border-transparent flex items-center justify-center text-red-500 hover:text-white transition-all cursor-pointer shrink-0"
                          >
                            {isCurrentPlaying ? (
                              <Pause className="w-4.5 h-4.5 fill-current" />
                            ) : (
                              <Play className="w-4.5 h-4.5 fill-current ml-0.5" />
                            )}
                          </button>

                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-neutral-50 truncate flex items-center gap-2">
                              <span>{track.title}</span>
                              {track.explicit === 'Explicit' && (
                                <span className="text-[8px] tracking-tight bg-red-950 text-red-400 font-mono px-1 border border-red-900/50 rounded uppercase font-bold shrink-0">
                                  Explicit
                                </span>
                              )}
                            </h4>
                            <p className="text-[10px] text-zinc-500 font-mono mt-0.5 truncate uppercase">ISRC: {track.isrc || 'In processing'}</p>
                          </div>
                        </div>

                        {/* Co-artists names splits breakdown summaries */}
                        <div className="flex items-center gap-4 shrink-0 text-xs">
                          {track.coArtists.length > 0 ? (
                            <div className="hidden sm:flex flex-col items-end">
                              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-tighter">Co-Artist Splits ({track.coArtists.length})</span>
                              <span className="text-[10px] text-zinc-400 font-medium">Split active</span>
                            </div>
                          ) : (
                            <div className="hidden sm:flex flex-col items-end">
                              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-tighter">Ownership Shares</span>
                              <span className="text-[10px] text-zinc-400 font-medium">100% Owner Splits</span>
                            </div>
                          )}

                          <span className="h-4 w-px bg-zinc-900" />
                          <span className="text-zinc-400 font-mono">{formatDuration(track.duration)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          ) : (
            <div className="text-center p-16 bg-zinc-950/80 rounded-2xl border border-zinc-900 text-zinc-600">
              <FileAudio className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
              <p className="text-sm font-medium">Select a catalog item to examine distribution credentials.</p>
            </div>
          )}
        </div>

      </div>

      {/* Persistent Animated Custom Audio Playbar */}
      {currentTrack && (
        <div className="fixed bottom-0 inset-x-0 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900/80 p-4 z-50 animate-slideUp text-xs shadow-2xl">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Left track details playing */}
            <div className="flex items-center gap-3.5 w-full sm:w-auto">
              <div className="w-10 h-10 rounded bg-red-950/60 border border-red-900/30 flex items-center justify-center text-red-500 shrink-0 font-mono text-xs font-bold font-mono">
                {selectedRelease ? (
                  <img src={selectedRelease.coverArtUrl} className="w-full h-full object-cover rounded" referrerPolicy="no-referrer" />
                ) : '✖'}
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest font-mono">Simulated Playing Now</span>
                <h4 className="text-xs font-bold leading-none mt-1 truncate text-neutral-50">{currentTrack.title}</h4>
                <p className="text-[9px] text-zinc-500 font-mono tracking-tight uppercase truncate mt-0.5">
                  {selectedRelease?.primaryArtist} • {selectedRelease?.title}
                </p>
              </div>
            </div>

            {/* Middle slider seeking controls */}
            <div className="flex-1 flex items-center gap-3.5 w-full">
              <span className="text-[10px] font-mono text-zinc-500">{formatDuration(playbackTime)}</span>
              
              {/* Seeking track slider bar */}
              <div 
                ref={progressRef}
                onClick={handleSeek}
                className="flex-1 h-1.5 rounded-full bg-zinc-800 relative cursor-pointer group"
              >
                <div 
                  className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-red-600 to-red-500 rounded-full cursor-pointer relative"
                  style={{ width: `${(playbackTime / (audioDuration || 1)) * 100}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white scale-0 group-hover:scale-100 transition-transform shadow" />
                </div>
              </div>

              <span className="text-[10px] font-mono text-zinc-500">{formatDuration(audioDuration)}</span>
            </div>

            {/* Right play control selectors & Volume controls */}
            <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
              
              {/* Play/Pause Button */}
              <button
                onClick={() => handlePlayPause(currentTrack)}
                className="w-10 h-10 rounded-full bg-red-650 hover:bg-red-500 text-white flex items-center justify-center transition-all cursor-pointer shadow shadow-red-900/50 shrink-0"
              >
                {isPlaying ? (
                  <Pause className="w-4.5 h-4.5 fill-current" />
                ) : (
                  <Play className="w-4.5 h-4.5 fill-current ml-0.5" />
                )}
              </button>

              {/* Volume sliders */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-1 rounded bg-zinc-900 border border-zinc-850 hover:text-white text-zinc-400 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-16 accent-red-600 h-1"
                />
              </div>

            </div>

          </div>

          {/* Hidden Core HTML5 Audio Element */}
          <audio ref={audioRef} autoPlay />
        </div>
      )}

    </div>
  );
}
export default CatalogView;
