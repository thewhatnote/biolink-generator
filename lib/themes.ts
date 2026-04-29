import { Theme } from '@/types';

export const FREE_THEMES: Theme[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    is_premium: false,
    css: `
      body { background: #ffffff; color: #1f2937; font-family: system-ui, sans-serif; }
      .link-card { background: #f3f4f6; border-radius: 8px; padding: 16px; margin: 8px 0; transition: transform 0.2s; }
      .link-card:hover { transform: translateY(-2px); }
      .avatar { width: 80px; height: 80px; border-radius: 50%; }
    `,
  },
  {
    id: 'gradient',
    name: 'Gradient',
    is_premium: false,
    css: `
      body { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-family: system-ui, sans-serif; }
      .link-card { background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); border-radius: 12px; padding: 16px; margin: 8px 0; transition: all 0.3s; }
      .link-card:hover { background: rgba(255,255,255,0.3); transform: scale(1.02); }
      .avatar { width: 80px; height: 80px; border-radius: 50%; border: 3px solid white; }
    `,
  },
  {
    id: 'dark',
    name: 'Dark',
    is_premium: false,
    css: `
      body { background: #111827; color: #f9fafb; font-family: system-ui, sans-serif; }
      .link-card { background: #1f2937; border-radius: 8px; padding: 16px; margin: 8px 0; transition: all 0.2s; border: 1px solid #374151; }
      .link-card:hover { border-color: #6366f1; }
      .avatar { width: 80px; height: 80px; border-radius: 50%; }
    `,
  },
  {
    id: 'bold',
    name: 'Bold',
    is_premium: false,
    css: `
      body { background: #000000; color: #ffffff; font-family: system-ui, sans-serif; }
      .link-card { background: #1a1a1a; border-radius: 0; padding: 20px; margin: 12px 0; border-left: 4px solid #6366f1; }
      .avatar { width: 80px; height: 80px; border-radius: 0; }
    `,
  },
  {
    id: 'clean',
    name: 'Clean',
    is_premium: false,
    css: `
      body { background: #f8fafc; color: #334155; font-family: Georgia, serif; }
      .link-card { background: white; border-radius: 16px; padding: 16px; margin: 8px 0; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
      .link-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
      .avatar { width: 80px; height: 80px; border-radius: 50%; }
    `,
  },
];

export const PREMIUM_THEMES: Theme[] = [
  {
    id: 'neon',
    name: 'Neon',
    is_premium: true,
    css: `
      body { background: #0a0a0a; color: #00ff00; font-family: monospace; }
      .link-card { background: transparent; border: 2px solid #00ff00; border-radius: 4px; padding: 16px; margin: 8px 0; text-shadow: 0 0 10px #00ff00; }
      .link-card:hover { box-shadow: 0 0 20px #00ff00; background: rgba(0,255,0,0.1); }
      .avatar { width: 80px; height: 80px; border-radius: 50%; box-shadow: 0 0 20px #00ff00; }
    `,
  },
  {
    id: 'glass',
    name: 'Glass',
    is_premium: true,
    css: `
      body { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; }
      .link-card { background: rgba(255,255,255,0.15); backdrop-filter: blur(20px); border-radius: 16px; padding: 16px; margin: 8px 0; border: 1px solid rgba(255,255,255,0.3); }
      .link-card:hover { background: rgba(255,255,255,0.25); }
      .avatar { width: 80px; height: 80px; border-radius: 50%; border: 3px solid rgba(255,255,255,0.5); }
    `,
  },
  {
    id: 'vintage',
    name: 'Vintage',
    is_premium: true,
    css: `
      body { background: #f5e6d3; color: #5c4033; font-family: 'Times New Roman', serif; }
      .link-card { background: #e8d5b7; border-radius: 0; padding: 16px; margin: 8px 0; border: 2px solid #8b7355; }
      .avatar { width: 80px; height: 80px; border-radius: 50%; border: 3px solid #8b7355; }
    `,
  },
  {
    id: 'modern',
    name: 'Modern',
    is_premium: true,
    css: `
      body { background: #09090b; color: #fafafa; font-family: system-ui, sans-serif; }
      .link-card { background: #18181b; border-radius: 24px; padding: 20px; margin: 8px 0; }
      .link-card:hover { background: #27272a; }
      .avatar { width: 80px; height: 80px; border-radius: 24px; }
    `,
  },
  {
    id: 'editorial',
    name: 'Editorial',
    is_premium: true,
    css: `
      body { background: #fafaf9; color: #1c1917; font-family: Georgia, serif; }
      .link-card { background: white; border: none; border-bottom: 2px solid #e7e5e4; border-radius: 0; padding: 20px 0; margin: 0; }
      .avatar { width: 80px; height: 80px; border-radius: 50%; }
    `,
  },
];

export const ALL_THEMES = [...FREE_THEMES, ...PREMIUM_THEMES];

export function getThemeById(id: string): Theme | undefined {
  return ALL_THEMES.find(t => t.id === id);
}