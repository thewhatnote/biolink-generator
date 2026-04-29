'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

interface AnalyticsData {
  totalLinks: number;
  totalClicks: number;
  topLinks: { id: string; title: string; clicks: number }[];
}

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then(res => res.json())
      .then(data => {
        setAnalytics(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-indigo-600">BioLink</Link>
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">← Back</Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-8">Analytics</h1>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : (
          <>
            {/* Overview Stats */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <p className="text-sm text-gray-500 mb-1">Total Links</p>
                <p className="text-3xl font-bold text-indigo-600">{analytics?.totalLinks ?? 0}</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <p className="text-sm text-gray-500 mb-1">Total Clicks</p>
                <p className="text-3xl font-bold text-indigo-600">{analytics?.totalClicks ?? 0}</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <p className="text-sm text-gray-500 mb-1">Avg. Click Rate</p>
                <p className="text-3xl font-bold text-indigo-600">
                  {analytics?.totalLinks && analytics.totalLinks > 0 
                    ? Math.round((analytics.totalClicks || 0) / analytics.totalLinks) 
                    : 0}
                </p>
              </div>
            </div>

            {/* Top Links */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Top Performing Links</h2>
              {analytics?.topLinks && analytics.topLinks.length > 0 ? (
                <div className="space-y-3">
                  {analytics.topLinks.map((link, index) => (
                    <div key={link.id} className="flex items-center gap-4 py-3 border-b last:border-0">
                      <span className="text-2xl font-bold text-gray-300">{index + 1}</span>
                      <div className="flex-1">
                        <p className="font-medium">{link.title}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-indigo-600">{link.clicks}</p>
                        <p className="text-xs text-gray-500">clicks</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No links with clicks yet</p>
              )}
            </div>

            {/* QR Code Section */}
            <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Your QR Code</h2>
              <p className="text-gray-500 mb-4">
                Share this QR code to let people discover your profile
              </p>
              <div className="flex items-center gap-6">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-32 h-32" />
                <div>
                  <p className="text-sm text-gray-500 mb-2">Download your QR code</p>
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
                    Download PNG
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}