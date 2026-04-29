'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

interface Stats {
  topLinks?: { id: string; title: string; clicks: number }[];
  totalLinks: number;
  totalClicks: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-indigo-600">BioLink</Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/profile" className="text-gray-600 hover:text-gray-900">
              Profile
            </Link>
            <Link href="/dashboard/links" className="text-gray-600 hover:text-gray-900">
              Links
            </Link>
            <Link href="/dashboard/themes" className="text-gray-600 hover:text-gray-900">
              Themes
            </Link>
            <Link href="/dashboard/analytics" className="text-gray-600 hover:text-gray-900">
              Analytics
            </Link>
            <button className="text-gray-600 hover:text-gray-900">Logout</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-sm text-gray-500 mb-1">Total Links</p>
            <p className="text-3xl font-bold text-indigo-600">
              {loading ? '...' : stats?.totalLinks ?? 0}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-sm text-gray-500 mb-1">Total Clicks</p>
            <p className="text-3xl font-bold text-indigo-600">
              {loading ? '...' : stats?.totalClicks ?? 0}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-sm text-gray-500 mb-1">Profile Views</p>
            <p className="text-3xl font-bold text-indigo-600">-</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link 
            href="/dashboard/links" 
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition group"
          >
            <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-600">Manage Links</h3>
            <p className="text-gray-500">Add, edit, and reorder your links</p>
          </Link>
          <Link 
            href="/dashboard/profile" 
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition group"
          >
            <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-600">Edit Profile</h3>
            <p className="text-gray-500">Update your display name, bio, and avatar</p>
          </Link>
          <Link 
            href="/dashboard/themes" 
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition group"
          >
            <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-600">Choose Theme</h3>
            <p className="text-gray-500">Customize your page appearance</p>
          </Link>
          <Link 
            href="/dashboard/analytics" 
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition group"
          >
            <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-600">View Analytics</h3>
            <p className="text-gray-500">See detailed click statistics</p>
          </Link>
        </div>

        {/* Top Links */}
        {stats?.topLinks && stats.topLinks.length > 0 && (
          <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Top Links</h2>
            <div className="space-y-3">
              {stats.topLinks.map((link: { id: string; title: string; clicks: number }) => (
                <div key={link.id} className="flex justify-between items-center py-2 border-b last:border-0">
                  <span className="text-gray-700">{link.title}</span>
                  <span className="text-gray-500">{link.clicks} clicks</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}