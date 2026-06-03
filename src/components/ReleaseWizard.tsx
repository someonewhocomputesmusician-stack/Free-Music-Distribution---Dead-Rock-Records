import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Upload, 
  Trash2, 
  Plus, 
  Music, 
  HeartCrack,
  CheckCircle,
  AlertTriangle,
  Flame,
  Globe2
} from 'lucide-react';
import { MusicRelease, MusicGenre, Track, CoArtist, ArtistRole } from '../types';
import { GENRES, SUPPORTED_STORES } from '../data';

interface ReleaseWizardProps {
  onBack: () => void;
  onSave: (release: MusicRelease) => void;
}

export function ReleaseWizard({ onBack, onSave }: ReleaseWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  // Form states
  const [title, setTitle] = useState('');
  const [primaryArtist, setPrimaryArtist] = useState('');
  const [genre, setGenre] = useState<MusicGenre>('Rock');
  const [language, setLanguage] = useState('English');
  const [releaseDate, setReleaseDate] = useState(() => {
    // Default to 14 days from now (standard store upload safety margin)
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 14);
    return futureDate.toISOString().split('T')[0];
  });
  const [upc, setUpc] = useState('');
  const [coverArtUrl, setCoverArtUrl] = useState('');
  const [selectedStores, setSelectedStores] = useState<string[]>(
    SUPPORTED_STORES.map(s => s.id) // Default checked all
  );

  // Tracks list state
  const [tracks, setTracks] = useState<Track[]>([
    {
      id: 'track-1',
      title: '',
      duration: 180, // Default 3min
      explicit: 'None',
      audioFileName: '',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // default demo track url
      coArtists: []
    }
  ]);

  // Validation messages state
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Drag and drop cover art state
  const [isDragOver, setIsDragOver] = useState(false);

  // Helper to generate a random UPC code
  const handleAutoGenerateUPC = () => {
    const random12Digits = Math.floor(100000000000 + Math.random() * 900000000000).toString();
    setUpc(random12Digits);
  };

  // Preset covers to pick from quickly as fallbacks or demo artwork generator
  const PRESET_COVERS = [
    'https://images.unsplash.com/photo-1549417229-aa67d3263c09?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80'
  ];

  // Track management helpers
  const handleAddTrack = () => {
    const nextTrackId = `track-${tracks.length + 1}`;
    setTracks([
      ...tracks,
      {
        id: nextTrackId,
        title: '',
        duration: 200,
        explicit: 'None',
        audioFileName: '',
        audioUrl: `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(tracks.length % 8) + 1}.mp3`,
        coArtists: []
      }
    ]);
  };

  const handleRemoveTrack = (idx: number) => {
    if (tracks.length === 1) return; // Must have at least one track
    const updated = tracks.filter((_, tIdx) => tIdx !== idx);
    setTracks(updated);
  };

  const handleUpdateTrackField = (idx: number, field: keyof Track, value: any) => {
    const updated = [...tracks];
    updated[idx] = {
      ...updated[idx],
      [field]: value
    };
    setTracks(updated);
  };

  // Track co-artist split helpers
  const handleAddCoArtist = (trackIdx: number) => {
    const updated = [...tracks];
    const coArts = updated[trackIdx].coArtists;
    const initialShares = coArts.reduce((acc, curr) => acc + curr.sharePercentage, 0);
    const remaining = Math.max(0, 100 - initialShares - 20); // default to split 20%
    
    coArts.push({
      id: `co-${Date.now()}`,
      name: '',
      role: 'Featuring',
      sharePercentage: remaining > 0 ? remaining : 0,
    });
    setTracks(updated);
  };

  const handleRemoveCoArtist = (trackIdx: number, coArtistIdx: number) => {
    const updated = [...tracks];
    updated[trackIdx].coArtists = updated[trackIdx].coArtists.filter((_, idx) => idx !== coArtistIdx);
    setTracks(updated);
  };

  const handleUpdateCoArtistField = (trackIdx: number, coArtistIdx: number, field: keyof CoArtist, value: any) => {
    const updated = [...tracks];
    updated[trackIdx].coArtists[coArtistIdx] = {
      ...updated[trackIdx].coArtists[coArtistIdx],
      [field]: value
    };
    setTracks(updated);
  };

  // Multi-select stores helper
  const handleToggleStore = (storeId: string) => {
    if (selectedStores.includes(storeId)) {
      setSelectedStores(selectedStores.filter(id => id !== storeId));
    } else {
      setSelectedStores([...selectedStores, storeId]);
    }
  };

  // Mock Upload Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      // Create objects URL representing it
      const objectUrl = URL.createObjectURL(file);
      setCoverArtUrl(objectUrl);
    }
  };

  const handleFileUploadMock = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const objectUrl = URL.createObjectURL(file);
      setCoverArtUrl(objectUrl);
    }
  };

  // Audio track uploader mock
  const handleAudioUploadMock = (trackIdx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const updated = [...tracks];
      updated[trackIdx].audioFileName = file.name;
      setTracks(updated);
    }
  };

  // Step calculations & navigation guards
  const validateStep = (step: number): boolean => {
    const errors: string[] = [];

    if (step === 1) {
      if (!title.trim()) errors.push("Release Title is required.");
      if (!primaryArtist.trim()) errors.push("Primary Artist is required.");
      if (primaryArtist.toLowerCase().includes('&') || primaryArtist.toLowerCase().includes('feat')) {
        errors.push("Avoid adding additional artists into the Primary Artist field. Set them in individual splits on step 4.");
      }
    }

    if (step === 2) {
      if (!coverArtUrl) errors.push("Art covers are required. Select a preset template or upload your artwork file.");
      
      tracks.forEach((track, idx) => {
        if (!track.title.trim()) {
          errors.push(`Track #${idx + 1} Title is missing.`);
        }
        const titleL = track.title.toLowerCase();
        if (titleL.includes('mp3') || titleL.includes('track') || titleL.includes('demo') || titleL.includes('wav')) {
          errors.push(`Track #${idx + 1} Title has invalid audio description tags (MP3, WAV, track, etc.).`);
        }
      });
    }

    if (step === 3) {
      if (selectedStores.length === 0) {
        errors.push("You must list at least one digital streaming store/platform for delivery.");
      }
    }

    if (step === 4) {
      // Validate split shares on tracks
      tracks.forEach((track, trackIdx) => {
        const coArts = track.coArtists;
        if (coArts.length > 0) {
          const totalShares = coArts.reduce((sum, curr) => sum + curr.sharePercentage, 0);
          if (totalShares > 100) {
            errors.push(`Track '${track.title || `Track #${trackIdx + 1}`}' total co-artist splits exceed 100% (${totalShares}%). Main artist receives nothing.`);
          }
        }
      });
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
        setValidationErrors([]);
      }
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setValidationErrors([]);
    }
  };

  // Handle final release save
  const handleSubmitRelease = () => {
    if (!validateStep(4)) return;

    // Create the release final model
    const newRelease: MusicRelease = {
      id: `drr-${Math.floor(100 + Math.random() * 900)}`,
      title,
      primaryArtist,
      genre,
      releaseDate,
      status: 'Processing', // default immediately under verification
      upc: upc || `DRUPC-${Math.floor(10000000 + Math.random() * 90000000)}`,
      coverArtUrl: coverArtUrl || PRESET_COVERS[0],
      stores: selectedStores,
      createdAt: new Date().toISOString(),
      tracks: tracks.map((track, idx) => ({
        ...track,
        isrc: track.isrc || `US-DRR-26-${Math.floor(10000 + Math.random() * 90000)}`,
      }))
    };

    onSave(newRelease);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fadeIn text-zinc-100 font-sans">
      
      {/* Header breadcrumb */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-900/80">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-zinc-400 hover:text-red-500 transition-colors text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4.5 h-4.5" />
          <span>Exit release engine</span>
        </button>

        {/* Dynamic header watermark replacement */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Release Desk</span>
          <span className="h-4 w-px bg-zinc-800" />
          <span className="text-xs font-semibold text-red-500 bg-red-950/40 border border-red-900/30 px-2 py-0.5 rounded font-mono uppercase">
            Dead Rock QC Approved
          </span>
        </div>
      </div>

      {/* Steps timeline indicator */}
      <div className="mb-10">
        <div className="flex items-center justify-between text-xs font-mono font-bold uppercase mb-4 text-zinc-500">
          <span>Metadata Creation Pipeline</span>
          <span className="text-red-500">Step {currentStep} of {totalSteps}</span>
        </div>
        
        {/* Visual timeline bar */}
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map(step => (
            <div 
              key={step} 
              className={`h-2 rounded-full transition-all duration-300 ${
                currentStep >= step 
                  ? 'bg-red-600 shadow-[0_0_12px_rgba(239,68,68,0.25)]' 
                  : 'bg-zinc-800'
              }`}
            />
          ))}
        </div>

        {/* Timeline Labels */}
        <div className="grid grid-cols-4 gap-2 text-[10px] font-mono tracking-tighter sm:tracking-normal font-bold uppercase text-center mt-2">
          <span className={currentStep >= 1 ? 'text-zinc-200' : 'text-zinc-600'}>1. Release info</span>
          <span className={currentStep >= 2 ? 'text-zinc-200' : 'text-zinc-600'}>2. Upload assets</span>
          <span className={currentStep >= 3 ? 'text-zinc-200' : 'text-zinc-600'}>3. Stores Setup</span>
          <span className={currentStep >= 4 ? 'text-zinc-200' : 'text-zinc-600'}>4. Rights & Splits</span>
        </div>
      </div>

      {/* Main Form container panels */}
      <div className="bg-zinc-950/80 rounded-2xl border border-zinc-900 shadow-2xl p-6 sm:p-10 mb-6">
        
        {/* Step 1: Release details */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-neutral-50 flex items-center gap-2">
                <Flame className="w-6 h-6 text-red-500" />
                <span>Primary Release Identity</span>
              </h2>
              <p className="text-zinc-400 text-xs mt-1">
                Enter your official album, single, or EP catalog details to begin legal compliance checks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                  Release Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Neon Horizon"
                  className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">
                  Primary Artist <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={primaryArtist}
                  onChange={(e) => setPrimaryArtist(e.target.value)}
                  placeholder="e.g. Shattered Alloy"
                  className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">Genre Group</label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value as MusicGenre)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-sm transition-all"
                >
                  {GENRES.map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">Primary Album Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-sm transition-all"
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish / Español</option>
                  <option value="Vietnamese">Vietnamese / Tiếng Việt</option>
                  <option value="Japanese">Japanese / 日本語</option>
                  <option value="German">German / Deutsch</option>
                  <option value="Chinese">Chinese / 中文</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">Global Store Release Date</label>
                <input
                  type="date"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-sm transition-all font-mono"
                />
                <span className="text-[10px] text-zinc-500 font-mono mt-1.5 block">
                  * Note: Releasing in 14 days avoids distribution delays.
                </span>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-2">Album UPC (Universal Product Code)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={upc}
                    onChange={(e) => setUpc(e.target.value)}
                    placeholder="Leave blank to auto-generate"
                    className="flex-1 px-4 py-3 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-600 text-sm transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAutoGenerateUPC}
                    className="px-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs font-semibold lowercase tracking-wide transition-all uppercase font-mono whitespace-nowrap cursor-pointer"
                  >
                    Generate Code
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Media covers and audio files */}
        {currentStep === 2 && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-neutral-50 flex items-center gap-2">
                <Upload className="w-6 h-6 text-red-500" />
                <span>Upload Assets & Build Album Tracks</span>
              </h2>
              <p className="text-zinc-400 text-xs mt-1">
                Drop your high-res audio tracks and album covers here. WAV and high-bitrate MP3 files are approved.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Cover Art Box */}
              <div className="md:col-span-1">
                <label className="block text-xs font-mono font-bold uppercase text-zinc-400 mb-3">
                  Cover Art File <span className="text-red-500">*</span>
                </label>
                
                {/* Visual Art Drag/Uploader area */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`w-full aspect-square rounded-2xl border-2 border-dashed relative overflow-hidden flex flex-col items-center justify-center p-4 transition-all ${
                    coverArtUrl 
                      ? 'border-zinc-800 bg-zinc-950' 
                      : isDragOver 
                      ? 'border-red-500 bg-red-950/10' 
                      : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                  }`}
                >
                  {coverArtUrl ? (
                    <>
                      <img 
                        src={coverArtUrl} 
                        alt="Release Artwork Preview" 
                        className="absolute inset-0 w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-zinc-950/90 p-3 flex justify-between items-center border-t border-zinc-800">
                        <span className="text-[10px] font-mono text-zinc-400 truncate">Preview Art active</span>
                        <button
                          type="button"
                          onClick={() => setCoverArtUrl('')}
                          className="p-1 rounded bg-zinc-900 hover:bg-red-950/60 text-zinc-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center">
                      <div className="p-3 bg-zinc-950/60 rounded-full border border-zinc-800 inline-block mb-3">
                        <Upload className="w-5 h-5 text-zinc-400" />
                      </div>
                      <p className="text-xs font-medium text-zinc-300">Drag & Drop Album Art</p>
                      <p className="text-[10px] text-zinc-500 mt-1">3000 x 3000 px minimum JPEG</p>
                      <label className="mt-4 inline-block px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold cursor-pointer select-none">
                        <span>Browse local</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUploadMock}
                          className="hidden"
                        />
                      </label>
                    </div>
                  )}
                </div>

                {/* Cover Presets Generator */}
                <div className="mt-4">
                  <span className="text-[10px] font-mono font-bold uppercase text-zinc-500 block mb-2">Preset Artwork Sandbox templates</span>
                  <div className="grid grid-cols-4 gap-2">
                    {PRESET_COVERS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCoverArtUrl(preset)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                          coverArtUrl === preset ? 'border-red-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={preset} alt={`Preset ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tracks List manager */}
              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-mono font-bold uppercase text-zinc-400">
                    Active Tracklist <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleAddTrack}
                    className="px-3 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-red-500 hover:text-red-400 border border-zinc-850 text-xs font-semibold uppercase font-mono flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Track</span>
                  </button>
                </div>

                <div className="space-y-4 max-h-[360px] overflow-y-auto pr-2">
                  {tracks.map((track, idx) => (
                    <div 
                      key={track.id} 
                      className="p-4 rounded-xl border border-zinc-800 bg-neutral-900/40 relative space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-red-500 bg-red-950/40 px-2 py-0.5 border border-red-900/20 rounded">
                          Track #{idx + 1}
                        </span>
                        {tracks.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveTrack(idx)}
                            className="p-1 rounded text-zinc-500 hover:text-red-500 hover:bg-zinc-800 transition-all cursor-pointer"
                          >
                            <Trash2 className="w-4.5 h-4.5" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="text"
                            value={track.title}
                            onChange={(e) => handleUpdateTrackField(idx, 'title', e.target.value)}
                            placeholder="Track Title (e.g. Broken Alloys)"
                            className="w-full px-3 py-2 rounded bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-600 text-xs text-sm"
                          />
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={track.explicit}
                            onChange={(e) => handleUpdateTrackField(idx, 'explicit', e.target.value)}
                            className="px-3 py-2 rounded bg-zinc-950 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-red-600 text-xs flex-1"
                          >
                            <option value="None">Not Explicit (SFW)</option>
                            <option value="Explicit">Explicit Lyrics (Contains swears)</option>
                            <option value="Clean">Clean Edit (Filtered/Muted swears)</option>
                          </select>
                        </div>
                      </div>

                      {/* Mock Audio track field uploader */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <div className="flex-1 px-3 py-2 rounded bg-zinc-950 border border-zinc-800 text-xs flex items-center justify-between">
                          <span className="text-zinc-500 truncate font-mono">
                            {track.audioFileName ? `🔊 ${track.audioFileName}` : 'No audio master uploaded'}
                          </span>
                          {track.audioFileName && (
                            <button
                              type="button"
                              onClick={() => handleUpdateTrackField(idx, 'audioFileName', '')}
                              className="text-red-500 hover:text-red-400 font-mono text-[10px]"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                        <label className="px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold font-mono uppercase text-center border border-zinc-750 cursor-pointer select-none">
                          <span>Upload WAV</span>
                          <input
                            type="file"
                            accept="audio/*"
                            onChange={(e) => handleAudioUploadMock(idx, e)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Distribution outlets list selection */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-neutral-50 flex items-center gap-2">
                <Globe2 className="w-6 h-6 text-red-500" />
                <span>Store Distribution Outlets</span>
              </h2>
              <p className="text-zinc-400 text-xs mt-1">
                Dead Rock direct pipelines transmit your metadata to over 150 stores. Check preferred destinations for delivery.
              </p>
            </div>

            <div className="flex justify-between items-center gap-4 bg-zinc-900/30 p-4 rounded-xl border border-zinc-800 text-xs">
              <span className="text-zinc-400">Selected: <strong className="text-zinc-100 font-bold">{selectedStores.length}</strong> outlets configured</span>
              <div className="flex gap-2 text-red-500">
                <button 
                  type="button" 
                  onClick={() => setSelectedStores(SUPPORTED_STORES.map(s => s.id))}
                  className="font-mono font-bold uppercase tracking-tight hover:underline cursor-pointer"
                >
                  Check All
                </button>
                <span className="text-zinc-800">|</span>
                <button 
                  type="button" 
                  onClick={() => setSelectedStores([])}
                  className="font-mono font-bold uppercase tracking-tight hover:underline cursor-pointer"
                >
                  Uncheck All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SUPPORTED_STORES.map(store => {
                const isChecked = selectedStores.includes(store.id);
                return (
                  <label 
                    key={store.id}
                    className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer select-none transition-all ${
                      isChecked 
                        ? 'border-red-500 bg-red-950/10' 
                        : 'border-zinc-800 bg-zinc-900/45 hover:border-zinc-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleStore(store.id)}
                      className="w-4 h-4 rounded border-zinc-800 text-red-600 bg-zinc-950 focus:ring-red-650"
                    />
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{store.logo}</span>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-neutral-50">{store.name}</span>
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-tighter">{store.category}</span>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Split sheets and Co-artists shares */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-neutral-50 flex items-center gap-2">
                <Plus className="w-6 h-6 text-red-500" />
                <span>Publishing & Royalty Split-Sheets</span>
              </h2>
              <p className="text-zinc-400 text-xs mt-1">
                Establish direct splits with co-writers, producers, and label groups per track. Dead Rock handles calculation splits during cashouts.
              </p>
            </div>

            <div className="space-y-6 max-h-[380px] overflow-y-auto pr-2">
              {tracks.map((track, trackIdx) => {
                const coArts = track.coArtists;
                const coArtsTotal = coArts.reduce((acc, curr) => acc + curr.sharePercentage, 0);
                const mainArtistShare = Math.max(0, 100 - coArtsTotal);

                return (
                  <div key={track.id} className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/30 space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-zinc-800/80">
                      <div>
                        <h3 className="text-xs font-mono font-bold uppercase text-red-500">Track Splits: {track.title || `Track #${trackIdx + 1}`}</h3>
                        <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Define splits totaling 100%</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddCoArtist(trackIdx)}
                        className="px-2.5 py-1 rounded bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 text-xs font-bold font-mono uppercase flex items-center gap-1 cursor-pointer transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Co-Artist / split</span>
                      </button>
                    </div>

                    {/* Main splits table / layout */}
                    <div className="space-y-3">
                      {/* Self share (main artist placeholder always handles remaining) */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-zinc-950/60 p-3 rounded-lg border border-zinc-850 text-xs">
                        <div className="font-mono text-zinc-400 uppercase font-bold flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-red-500" />
                          <span>Main Creator (Owner Splits)</span>
                        </div>
                        <div className="text-zinc-500 font-semibold italic flex items-center">
                          Primary billing account
                        </div>
                        <div className="text-right font-mono font-bold text-zinc-100 flex items-center justify-end">
                          <span>{mainArtistShare}%</span>
                        </div>
                      </div>

                      {/* Co-artists actual controls */}
                      {coArts.map((coArt, coIdx) => (
                        <div 
                          key={coArt.id}
                          className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-3 rounded-lg border border-zinc-800 bg-zinc-950 text-xs items-center"
                        >
                          <div>
                            <input
                              type="text"
                              value={coArt.name}
                              onChange={(e) => handleUpdateCoArtistField(trackIdx, coIdx, 'name', e.target.value)}
                              placeholder="Co-Artist Name"
                              className="w-full px-2 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-medium"
                            />
                          </div>

                          <div>
                            <select
                              value={coArt.role}
                              onChange={(e) => handleUpdateCoArtistField(trackIdx, coIdx, 'role', e.target.value as ArtistRole)}
                              className="w-full px-2 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-[11px]"
                            >
                              <option value="Featuring">Featuring Artist</option>
                              <option value="Producer">Producer</option>
                              <option value="Writer">Songwriter/Lyricist</option>
                              <option value="Main Artist">Secondary Main Artist</option>
                            </select>
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min="1"
                              max="100"
                              value={coArt.sharePercentage}
                              onChange={(e) => handleUpdateCoArtistField(trackIdx, coIdx, 'sharePercentage', parseInt(e.target.value) || 0)}
                              className="w-16 px-2 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-mono text-center"
                            />
                            <span className="text-zinc-500">% share</span>
                          </div>

                          <div className="text-right">
                            <button
                              type="button"
                              onClick={() => handleRemoveCoArtist(trackIdx, coIdx)}
                              className="text-xs font-mono lowercase hover:underline text-red-500 hover:text-red-400 cursor-pointer"
                            >
                              remove split
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Real-time Validation Log Drawer (if any exist) */}
        {validationErrors.length > 0 && (
          <div className="mt-8 bg-red-950/20 border border-red-900/50 rounded-xl p-4 animate-flash">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-red-400 flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span>Blocking compliance conflicts ({validationErrors.length})</span>
            </h4>
            <ul className="space-y-1 text-xs text-red-200">
              {validationErrors.map((err, idx) => (
                <li key={idx} className="list-disc list-inside leading-normal">{err}</li>
              ))}
            </ul>
          </div>
        )}

      </div>

      {/* Footer Navigation Buttons */}
      <div className="flex gap-4">
        {currentStep > 1 && (
          <button
            type="button"
            onClick={handlePreviousStep}
            className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        )}

        {currentStep < totalSteps ? (
          <button
            type="button"
            onClick={handleNextStep}
            className="flex-2 bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-red-900/25"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            id="btn-submit-dist"
            onClick={handleSubmitRelease}
            className="flex-2 bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xl shadow-red-600/30"
          >
            <Sparkles className="w-4.5 h-4.5 text-white" />
            <span>Transmit to Global Stores</span>
          </button>
        )}
      </div>

    </div>
  );
}
export default ReleaseWizard;
