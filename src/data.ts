import { MusicGenre, MusicRelease, StreamMetric, PayoutRequest, MetricSummary } from './types';

// Supported Global DSPs (Digital Service Providers/Stores)
export interface StoreMeta {
  id: string;
  name: string;
  logo: string;
  category: 'Major Streaming' | 'Social Video' | 'Niche/Indie' | 'Asia/Alt';
  royaltyPerStream: number;
}

export const SUPPORTED_STORES: StoreMeta[] = [
  { id: 'spotify', name: 'Spotify', logo: '🎧', category: 'Major Streaming', royaltyPerStream: 0.0039 },
  { id: 'apple', name: 'Apple Music', logo: '🍏', category: 'Major Streaming', royaltyPerStream: 0.0078 },
  { id: 'tiktok', name: 'TikTok', logo: '🎵', category: 'Social Video', royaltyPerStream: 0.0012 },
  { id: 'youtube', name: 'YouTube Music', logo: '📺', category: 'Major Streaming', royaltyPerStream: 0.0024 },
  { id: 'amazon', name: 'Amazon Music', logo: '📦', category: 'Major Streaming', royaltyPerStream: 0.0042 },
  { id: 'deezer', name: 'Deezer', logo: '📻', category: 'Niche/Indie', royaltyPerStream: 0.0051 },
  { id: 'tidal', name: 'Tidal', logo: '🌊', category: 'Niche/Indie', royaltyPerStream: 0.0125 },
  { id: 'joox', name: 'JOOX', logo: '💬', category: 'Asia/Alt', royaltyPerStream: 0.0018 },
  { id: 'qq', name: 'QQ Music', logo: '✨', category: 'Asia/Alt', royaltyPerStream: 0.0015 },
  { id: 'netease', name: 'NetEase Cloud', logo: '☁️', category: 'Asia/Alt', royaltyPerStream: 0.0014 },
];

export const GENRES: MusicGenre[] = [
  'Rock',
  'Heavy Metal',
  'Indie Rock',
  'Hardcore',
  'Punk',
  'Alternative',
  'Synthwave',
  'Lo-Fi',
  'Hip Hop',
  'Electronic',
  'Pop'
];

export const COUNTRIES = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳' },
];

// Initial default releases in catalog
export const DEFAULT_RELEASES: MusicRelease[] = [
  {
    id: 'drr-001',
    title: 'Rusty Crown',
    primaryArtist: 'The Cemetery Club',
    genre: 'Heavy Metal',
    releaseDate: '2026-02-12',
    status: 'Distributed',
    upc: '190284719283',
    coverArtUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    stores: ['spotify', 'apple', 'tiktok', 'youtube', 'amazon', 'deezer'],
    createdAt: '2026-01-10T14:32:00Z',
    tracks: [
      {
        id: 't-101',
        title: 'Rusty Crown',
        isrc: 'US-DRR-26-00101',
        duration: 218,
        explicit: 'Explicit',
        audioFileName: 'rusty_crown_final_master_v3.wav',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // open-source demo music URL
        coArtists: [
          { id: 'c-1', name: 'Johnny Graves', role: 'Main Artist', sharePercentage: 50 },
          { id: 'c-2', name: 'Alex Void', role: 'Producer', sharePercentage: 30 },
          { id: 'c-3', name: 'Vesper Nyx', role: 'Writer', sharePercentage: 20 },
        ],
      },
      {
        id: 't-102',
        title: 'Bury the Sunset',
        isrc: 'US-DRR-26-00102',
        duration: 184,
        explicit: 'None',
        audioFileName: 'bury_sunset.wav',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        coArtists: [
          { id: 'c-1', name: 'Johnny Graves', role: 'Main Artist', sharePercentage: 70 },
          { id: 'c-3', name: 'Vesper Nyx', role: 'Writer', sharePercentage: 30 },
        ],
      }
    ],
  },
  {
    id: 'drr-002',
    title: 'Neon Epitaph',
    primaryArtist: 'Ghost Circuit',
    genre: 'Synthwave',
    releaseDate: '2026-05-01',
    status: 'Distributed',
    upc: '748291048291',
    coverArtUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=600&auto=format&fit=crop&q=80',
    stores: ['spotify', 'apple', 'tiktok', 'youtube', 'tidal'],
    createdAt: '2026-04-15T09:12:15Z',
    tracks: [
      {
        id: 't-201',
        title: 'Neon Epitaph',
        isrc: 'US-DRR-26-00201',
        duration: 245,
        explicit: 'None',
        audioFileName: 'neon_epitaph_mstr.wav',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        coArtists: [
          { id: 'c-4', name: 'Retro Synth Lord', role: 'Main Artist', sharePercentage: 100 },
        ],
      }
    ],
  },
  {
    id: 'drr-003',
    title: 'Riot Protocol',
    primaryArtist: 'Vandal Instinct',
    genre: 'Punk',
    releaseDate: '2026-06-15',
    status: 'Processing',
    upc: '',
    coverArtUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&auto=format&fit=crop&q=80',
    stores: ['spotify', 'apple', 'tiktok', 'youtube', 'deezer'],
    createdAt: '2026-06-01T11:00:00Z',
    tracks: [
      {
        id: 't-301',
        title: 'Riot Control',
        duration: 165,
        explicit: 'Explicit',
        audioFileName: 'riot_control_premaster.wav',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        coArtists: [
          { id: 'c-5', name: 'Rex Riot', role: 'Main Artist', sharePercentage: 60 },
          { id: 'c-6', name: 'Slash Taylor', role: 'Producer', sharePercentage: 40 },
        ],
      }
    ],
  }
];

// Initial Payout requests
export const DEFAULT_PAYOUTS: PayoutRequest[] = [
  {
    id: 'pay-001',
    amount: 1450.00,
    date: '2026-02-28',
    status: 'Completed',
    paymentMethod: 'PayPal',
    details: 'paypal-deposits@cementaryclub.band',
  },
  {
    id: 'pay-002',
    amount: 890.50,
    date: '2026-04-30',
    status: 'Completed',
    paymentMethod: 'Bank Transfer',
    details: 'Chase Bank Checking ending in 4829',
  },
  {
    id: 'pay-003',
    amount: 520.00,
    date: '2026-05-25',
    status: 'Pending',
    paymentMethod: 'PayPal',
    details: 'paypal-deposits@cementaryclub.band',
  }
];

// Generates simulated stream history data over preceding periods
export const generateSimulatedMetrics = (releases: MusicRelease[]): StreamMetric[] => {
  const metrics: StreamMetric[] = [];
  const activeReleases = releases.filter(r => r.status === 'Distributed');
  if (activeReleases.length === 0) return [];

  // Generate 7 days/months history for graphs
  const dates = [
    '2026-05-27',
    '2026-05-28',
    '2026-05-29',
    '2026-05-30',
    '2026-05-31',
    '2026-06-01',
    '2026-06-02',
  ];

  const platforms = ['Spotify', 'Apple Music', 'TikTok', 'YouTube', 'Amazon'] as const;
  
  dates.forEach(date => {
    platforms.forEach(platform => {
      COUNTRIES.forEach(country => {
        // Base seed depending on platform
        let baseCount = 1200;
        if (platform === 'Spotify') baseCount = 4500;
        if (platform === 'Apple Music') baseCount = 3200;
        if (platform === 'TikTok') baseCount = 8000; // high volume, low royalty

        const randomFactor = 0.7 + Math.random() * 0.6;
        const streams = Math.round(baseCount * randomFactor);
        
        // Find average royalty coefficient
        let coeff = 0.004;
        if (platform === 'Spotify') coeff = 0.0039;
        if (platform === 'Apple Music') coeff = 0.0078;
        if (platform === 'TikTok') coeff = 0.0012;
        if (platform === 'YouTube') coeff = 0.0024;
        if (platform === 'Amazon') coeff = 0.0042;

        const revenue = Number((streams * coeff).toFixed(4));

        metrics.push({
          date,
          streams,
          revenue,
          platform,
          country: country.name,
        });
      });
    });
  });

  return metrics;
};

export const calculateSummary = (
  releases: MusicRelease[],
  payouts: PayoutRequest[],
  metrics: StreamMetric[]
): MetricSummary => {
  const activeReleasesCount = releases.filter(r => r.status === 'Distributed').length;

  // Let's assume some stable historic earning numbers plus simulated recent metrics
  const historicStreams = 284910;
  const historicEarnings = 1542.40;

  const currentStreams = metrics.reduce((acc, curr) => acc + curr.streams, 0);
  const currentEarnings = Number(metrics.reduce((acc, curr) => acc + curr.revenue, 0).toFixed(2));

  const totalStreams = historicStreams + currentStreams;
  const totalEarnings = Number((historicEarnings + currentEarnings).toFixed(2));

  // Subtract completed payouts from total earnings to form available balance
  const completedPayoutsTotal = payouts
    .filter(p => p.status === 'Completed')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const pendingPayoutsTotal = payouts
    .filter(p => p.status === 'Pending')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balanceAvailable = Number((totalEarnings - completedPayoutsTotal - pendingPayoutsTotal).toFixed(2));

  return {
    totalStreams,
    totalEarnings,
    balanceAvailable: Math.max(0, balanceAvailable),
    activeReleasesCount,
  };
};
