'use client';

import { useState } from 'react';
import { Link, SOCIAL_ICONS } from '@/types';

interface LinkEditorProps {
  link: Link | null;
  onSave: (link: { title: string; url: string; icon?: string }) => void;
  onClose: () => void;
}

export default function LinkEditor({ link, onSave, onClose }: LinkEditorProps) {
  const [title, setTitle] = useState(link?.title || '');
  const [url, setUrl] = useState(link?.url || '');
  const [icon, setIcon] = useState(link?.icon || '');
  const [errors, setErrors] = useState<{ title?: string; url?: string }>({});

  const validate = () => {
    const newErrors: { title?: string; url?: string } = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!url.trim()) {
      newErrors.url = 'URL is required';
    } else if (!isValidUrl(url)) {
      newErrors.url = 'Please enter a valid URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch {
      return string.startsWith('/') || string.startsWith('#');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    onSave({ title: title.trim(), url: url.trim(), icon: icon || undefined });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">{link ? 'Edit Link' : 'Add Link'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="My Website"
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none ${errors.url ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="https://example.com"
            />
            {errors.url && <p className="text-red-500 text-sm mt-1">{errors.url}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Icon (optional)</label>
            <div className="grid grid-cols-5 gap-2">
              {SOCIAL_ICONS.map((sicon) => (
                <button
                  key={sicon.id}
                  type="button"
                  onClick={() => setIcon(icon === sicon.emoji ? '' : sicon.emoji)}
                  className={`p-2 text-xl rounded-lg border ${icon === sicon.emoji ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'}`}
                  title={sicon.name}
                >
                  {sicon.emoji}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            {link ? 'Save Changes' : 'Add Link'}
          </button>
        </form>
      </div>
    </div>
  );
}