/**
 * Types & Interfaces for Dead Rock Records Music Distribution Platform (2026)
 */

export type ReleaseStatus = 'Draft' | 'Processing' | 'Distributed' | 'Review Required';

export type MusicGenre =
  | 'Rock'
  | 'Heavy Metal'
  | 'Indie Rock'
  | 'Hardcore'
  | 'Hip Hop'
  | 'Electronic'
  | 'Pop'
  | 'Lo-Fi'
  | 'Punk'
  | 'Alternative'
  | 'Synthwave';

export type ArtistRole = 'Main Artist' | 'Featuring' | 'Producer' | 'Writer';

export interface CoArtist {
  id: string;
  name: string;
  role: ArtistRole;
  sharePercentage: number;
}

export interface Track {
  id: string;
  title: string;
  isrc?: string;
  duration: number; // in seconds
  explicit: 'None' | 'Explicit' | 'Clean';
  audioFileName?: string;
  audioUrl?: string;
  coArtists: CoArtist[];
}

export interface MusicRelease {
  id: string;
  title: string;
  primaryArtist: string;
  genre: MusicGenre;
  releaseDate: string;
  status: ReleaseStatus;
  upc?: string;
  coverArtUrl: string;
  stores: string[];
  tracks: Track[];
  createdAt: string;
}

export interface StreamMetric {
  date: string;
  streams: number;
  revenue: number;
  platform: 'Spotify' | 'Apple Music' | 'TikTok' | 'YouTube' | 'Amazon' | 'Deezer';
  country: string;
}

export interface PayoutRequest {
  id: string;
  amount: number;
  date: string;
  status: 'Pending' | 'Completed' | 'Failed';
  paymentMethod: 'PayPal' | 'Bank Transfer' | 'Wire';
  details: string;
}

export interface MetricSummary {
  totalStreams: number;
  totalEarnings: number;
  balanceAvailable: number;
  activeReleasesCount: number;
}
