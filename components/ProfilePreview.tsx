'use client';

import { Profile, Link } from '@/types';
import { getThemeById } from '@/lib/themes';

interface ProfilePreviewProps {
  profile: Profile;
  links: Link[];
}

export default function ProfilePreview({ profile, links }: ProfilePreviewProps) {
  const theme = getThemeById(profile.theme) || getThemeById('minimal');

  return (
    <div 
      className="max-w-sm mx-auto rounded-xl overflow-hidden shadow-lg border"
      dangerouslySetInnerHTML={{ __html: `<style>${theme?.css || ''}</style>` }}
    >
      <div className="p-6">
        {/* Profile Header */}
        <div className="text-center mb-6">
          {profile.avatar_url ? (
            <img 
              src={profile.avatar_url} 
              alt={profile.display_name || profile.username}
              className="avatar mx-auto mb-3"
            />
          ) : (
            <div className="avatar mx-auto mb-3 bg-indigo-100 flex items-center justify-center text-2xl">
              {(profile.display_name || profile.username).charAt(0).toUpperCase()}
            </div>
          )}
          <h2 className="text-xl font-bold">{profile.display_name || profile.username}</h2>
          {profile.bio && <p className="text-sm mt-1 opacity-70">{profile.bio}</p>}
        </div>

        {/* Links */}
        <div className="space-y-2">
          {links.map((link) => (
            <a 
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card block text-center py-3 px-4"
            >
              {link.icon && <span className="mr-2">{link.icon}</span>}
              {link.title}
            </a>
          ))}
          {links.length === 0 && (
            <p className="text-center text-sm opacity-50 py-4">No links yet</p>
          )}
        </div>
      </div>
    </div>
  );
}