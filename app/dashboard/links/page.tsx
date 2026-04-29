'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Link as LinkType, SOCIAL_ICONS } from '@/types';
import LinkCard from '@/components/LinkCard';
import LinkEditor from '@/components/LinkEditor';

export default function LinksPage() {
  const [links, setLinks] = useState<LinkType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingLink, setEditingLink] = useState<LinkType | null>(null);

  const fetchLinks = async () => {
    try {
      const res = await fetch('/api/links');
      const data = await res.json();
      setLinks(data);
    } catch (error) {
      console.error('Failed to fetch links:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleAddLink = () => {
    setEditingLink(null);
    setShowEditor(true);
  };

  const handleEditLink = (link: LinkType) => {
    setEditingLink(link);
    setShowEditor(true);
  };

  const handleDeleteLink = async (linkId: string) => {
    if (!confirm('Are you sure you want to delete this link?')) return;

    try {
      const res = await fetch(`/api/links?id=${linkId}`, { method: 'DELETE' });
      if (res.ok) {
        setLinks(prev => prev.filter(l => l.id !== linkId));
      }
    } catch (error) {
      console.error('Failed to delete link:', error);
    }
  };

  const handleSaveLink = async (linkData: { title: string; url: string; icon?: string }) => {
    try {
      if (editingLink) {
        const res = await fetch('/api/links', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...linkData, id: editingLink.id }),
        });
        if (res.ok) {
          const updated = await res.json();
          setLinks(prev => prev.map(l => l.id === editingLink.id ? updated : l));
        }
      } else {
        const res = await fetch('/api/links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(linkData),
        });
        if (res.ok) {
          const newLink = await res.json();
          setLinks(prev => [...prev, newLink]);
        }
      }
      setShowEditor(false);
    } catch (error) {
      console.error('Failed to save link:', error);
    }
  };

  const handleMoveUp = async (index: number) => {
    if (index === 0) return;
    const newLinks = [...links];
    [newLinks[index - 1], newLinks[index]] = [newLinks[index], newLinks[index - 1]];
    setLinks(newLinks);

    // Reorder in database
    await fetch('/api/links', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        id: newLinks[index].id, 
        position: newLinks[index - 1].position 
      }),
    });
  };

  const handleMoveDown = async (index: number) => {
    if (index === links.length - 1) return;
    const newLinks = [...links];
    [newLinks[index], newLinks[index + 1]] = [newLinks[index + 1], newLinks[index]];
    setLinks(newLinks);

    // Reorder in database
    await fetch('/api/links', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        id: newLinks[index].id, 
        position: newLinks[index + 1].position 
      }),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-indigo-600">BioLink</Link>
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">← Back</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Links</h1>
          <button
            onClick={handleAddLink}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            + Add Link
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : links.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500 mb-4">No links yet. Add your first link!</p>
            <button
              onClick={handleAddLink}
              className="text-indigo-600 font-semibold hover:text-indigo-700"
            >
              + Add your first link
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {links.map((link, index) => (
              <LinkCard
                key={link.id}
                link={link}
                onEdit={() => handleEditLink(link)}
                onDelete={() => handleDeleteLink(link.id)}
                onMoveUp={index > 0 ? () => handleMoveUp(index) : undefined}
                onMoveDown={index < links.length - 1 ? () => handleMoveDown(index) : undefined}
              />
            ))}
          </div>
        )}
      </main>

      {showEditor && (
        <LinkEditor
          link={editingLink}
          onSave={handleSaveLink}
          onClose={() => setShowEditor(false)}
        />
      )}
    </div>
  );
}