'use client';

import { Theme } from '@/types';

interface ThemeSelectorProps {
  theme: Theme;
  selected: boolean;
  onSelect: () => void;
  locked?: boolean;
}

export default function ThemeSelector({ theme, selected, onSelect, locked }: ThemeSelectorProps) {
  const previewStyles = theme.css
    .replace(/body/g, '.preview')
    .replace(/\.link-card/g, '.preview .link-card')
    .replace(/\.avatar/g, '.preview .avatar');

  return (
    <div 
      className={`relative cursor-pointer rounded-xl overflow-hidden border-2 transition ${
        selected ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-gray-200 hover:border-gray-300'
      } ${locked ? 'opacity-75' : ''}`}
      onClick={locked ? undefined : onSelect}
    >
      {/* Preview Area */}
      <div className="bg-white h-40 overflow-hidden relative">
        <div dangerouslySetInnerHTML={{ __html: `<style>${previewStyles}</style><div class="preview p-4 text-center"><div class="avatar w-12 h-12 rounded-full bg-gray-200 mx-auto mb-2"></div><div class="link-card p-2 mb-1 text-sm">Link 1</div><div class="link-card p-2 mb-1 text-sm">Link 2</div></div>` }} />
      </div>
      
      {/* Theme Name */}
      <div className="p-3 border-t bg-gray-50">
        <p className="font-medium text-sm">{theme.name}</p>
        {locked && <p className="text-xs text-amber-600 mt-1">Premium</p>}
      </div>

      {/* Selected Indicator */}
      {selected && (
        <div className="absolute top-2 right-2 bg-indigo-500 text-white rounded-full p-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </div>
  );
}