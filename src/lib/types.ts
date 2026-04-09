export type Category = 'billboard' | 'raket' | 'pano' | 'kopru';

export const CATEGORIES: { value: Category; label: string; color: string; icon: string }[] = [
  { value: 'billboard', label: 'Billboard', color: '#6366f1', icon: '🟦' },
  { value: 'raket',     label: 'Raket',     color: '#f59e0b', icon: '🟨' },
  { value: 'pano',      label: 'Pano',      color: '#10b981', icon: '🟩' },
  { value: 'kopru',     label: 'Köprü',     color: '#ef4444', icon: '🟥' },
];

export const CATEGORY_MAP: Record<Category, { label: string; color: string; bg: string }> = {
  billboard: { label: 'Billboard', color: '#6366f1', bg: '#eef2ff' },
  raket:     { label: 'Raket',     color: '#f59e0b', bg: '#fffbeb' },
  pano:      { label: 'Pano',      color: '#10b981', bg: '#ecfdf5' },
  kopru:     { label: 'Köprü',     color: '#ef4444', bg: '#fef2f2' },
};

export interface Location {
  id: string;
  code: string;
  name: string;
  category: Category;
  region: string;
  neighborhood: string;
  address: string;
  width: number;
  height: number;
  latitude: number;
  longitude: number;
  photos: string[];
  description: string;
  campaign_ids: string[];
  created_at: string;
  updated_at: string;
}

export interface Campaign {
  id: string;
  name: string;
  description: string;
  color: string;
  start_date: string;
  end_date: string;
  location_ids: string[];
  created_at: string;
}

export interface FilterState {
  categories: Category[];
  campaign_id: string | null;
  region: string | null;
  neighborhood: string | null;
  search: string;
}
