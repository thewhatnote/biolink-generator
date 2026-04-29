import { notFound } from 'next/navigation';
import { getProfileByUsername, getLinksByUserId } from '@/lib/supabase';
import { getThemeById } from '@/lib/themes';

interface ProfileData {
  id: string;
  username: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  theme: string | null;
  custom_url: string | null;
  created_at: string;
}

interface LinkData {
  id: string;
  title: string;
  url: string;
  icon: string | null;
  position: number;
}

interface PageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { username } = await params;
  const profile = await getProfileByUsername(username) as ProfileData | null;
  
  if (!profile) {
    return { title: 'Profile not found' };
  }

  return {
    title: `${profile.display_name || profile.username} - BioLink`,
    description: profile.bio || `Check out ${profile.username}'s links`,
  };
}

export default async function UserProfilePage({ params }: PageProps) {
  const { username } = await params;
  const profile = await getProfileByUsername(username) as ProfileData | null;

  if (!profile) {
    notFound();
  }

  const links = await getLinksByUserId(profile.id) as LinkData[];
  const themeData = getThemeById(profile.theme || 'minimal');
  const theme = themeData || { css: '' };

  return (
    <div className="min-h-screen" dangerouslySetInnerHTML={{ __html: `<style>${theme?.css || ''}</style>` }}>
      <div className="max-w-lg mx-auto px-4 py-12">
        {/* Profile Header */}
        <div className="text-center mb-8">
          {profile.avatar_url ? (
            <img 
              src={profile.avatar_url} 
              alt={profile.display_name || profile.username}
              className="avatar mx-auto mb-4"
            />
          ) : (
            <div className="avatar mx-auto mb-4 bg-indigo-100 flex items-center justify-center text-3xl">
              {(profile.display_name || profile.username).charAt(0).toUpperCase()}
            </div>
          )}
          <h1 className="text-2xl font-bold">{profile.display_name || profile.username}</h1>
          {profile.bio && <p className="text-gray-500 mt-2">{profile.bio}</p>}
        </div>

        {/* Links */}
        <div className="space-y-3">
          {links.map((link) => (
            <a 
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card block text-center"
            >
              {link.icon && <span className="mr-2">{link.icon}</span>}
              {link.title}
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-400">
          <a href="/" className="hover:text-gray-600">Create your own BioLink →</a>
        </div>
      </div>
    </div>
  );
}
