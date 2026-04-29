'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ALL_THEMES } from '@/lib/themes';
import ThemeSelector from '@/components/ThemeSelector';

export default function ThemesPage() {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!selectedTheme) return;
    
    setSaving(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: selectedTheme }),
      });
      
      if (res.ok) {
        alert('Theme saved!');
      }
    } catch (error) {
      alert('Failed to save theme');
    }
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-indigo-600">BioLink</Link>
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">← Back</Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Themes</h1>
            <p className="text-gray-500 mt-1">Choose a theme for your profile page</p>
          </div>
          {selectedTheme && (
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Theme'}
            </button>
          )}
        </div>

        {/* Free Themes */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4">Free Themes</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {ALL_THEMES.filter(t => !t.is_premium).map(theme => (
              <ThemeSelector
                key={theme.id}
                theme={theme}
                selected={selectedTheme === theme.id}
                onSelect={() => setSelectedTheme(theme.id)}
              />
            ))}
          </div>
        </div>

        {/* Premium Themes */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Premium Themes <span className="text-sm font-normal text-gray-500">($5/mo)</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {ALL_THEMES.filter(t => t.is_premium).map(theme => (
              <div key={theme.id} className="relative">
                <div className="absolute top-3 right-3 bg-amber-500 text-white text-xs px-2 py-1 rounded-full font-semibold z-10">
                  PRO
                </div>
                <ThemeSelector
                  theme={theme}
                  selected={selectedTheme === theme.id}
                  onSelect={() => setSelectedTheme(theme.id)}
                  locked
                />
              </div>
            ))}
          </div>
          <p className="text-center mt-6 text-gray-500">
            Upgrade to Pro to unlock all themes, unlimited links, and advanced analytics.
          </p>
        </div>
      </main>
    </div>
  );
}