'use client';

import { SOCIAL_ICONS, SocialIcon } from '@/types';

interface SocialIconPickerProps {
  selected?: string;
  onSelect: (icon: string) => void;
}

export default function SocialIconPicker({ selected, onSelect }: SocialIconPickerProps) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {SOCIAL_ICONS.map((sicon) => (
        <button
          key={sicon.id}
          type="button"
          onClick={() => onSelect(sicon.emoji)}
          className={`p-3 text-2xl rounded-lg border transition ${
            selected === sicon.emoji 
              ? 'border-indigo-500 bg-indigo-50' 
              : 'border-gray-200 hover:border-indigo-300'
          }`}
          title={sicon.name}
        >
          {sicon.emoji}
        </button>
      ))}
    </div>
  );
}