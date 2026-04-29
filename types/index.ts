export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  theme: string;
  custom_url: string | null;
  created_at: string;
}

export interface Link {
  id: string;
  user_id: string;
  title: string;
  url: string;
  icon: string | null;
  position: number;
  clicks: number;
  created_at: string;
}

export interface LinkAnalytics {
  id: string;
  link_id: string;
  clicked_at: string;
  ip_address: string | null;
  user_agent: string | null;
  referrer: string | null;
  location: Record<string, unknown> | null;
}

export interface Theme {
  id: string;
  name: string;
  css: string;
  is_premium: boolean;
}

export interface User {
  id: string;
  email: string;
}

export type SocialIcon = 
  | 'instagram' | 'twitter' | 'linkedin' | 'github' 
  | 'youtube' | 'tiktok' | 'facebook' | 'website' 
  | 'email' | 'phone';

export const SOCIAL_ICONS: { id: SocialIcon; name: string; emoji: string }[] = [
  { id: 'instagram', name: 'Instagram', emoji: '📸' },
  { id: 'twitter', name: 'Twitter/X', emoji: '🐦' },
  { id: 'linkedin', name: 'LinkedIn', emoji: '💼' },
  { id: 'github', name: 'GitHub', emoji: '💻' },
  { id: 'youtube', name: 'YouTube', emoji: '📺' },
  { id: 'tiktok', name: 'TikTok', emoji: '🎵' },
  { id: 'facebook', name: 'Facebook', emoji: '👥' },
  { id: 'website', name: 'Website', emoji: '🌐' },
  { id: 'email', name: 'Email', emoji: '✉️' },
  { id: 'phone', name: 'Phone', emoji: '📞' },
];