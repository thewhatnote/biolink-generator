'use client';

import { Link } from '@/types';

interface LinkCardProps {
  link: Link;
  onEdit: () => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}

export default function LinkCard({ link, onEdit, onDelete, onMoveUp, onMoveDown }: LinkCardProps) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm flex items-center gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          {link.icon && <span className="text-xl">{link.icon}</span>}
          <span className="font-medium">{link.title}</span>
        </div>
        <p className="text-sm text-gray-500 truncate">{link.url}</p>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">{link.clicks} clicks</span>
        
        <div className="flex flex-col gap-1">
          {onMoveUp && (
            <button
              onClick={onMoveUp}
              className="p-1 text-gray-400 hover:text-gray-600"
              title="Move up"
            >
              ↑
            </button>
          )}
          {onMoveDown && (
            <button
              onClick={onMoveDown}
              className="p-1 text-gray-400 hover:text-gray-600"
              title="Move down"
            >
              ↓
            </button>
          )}
        </div>
        
        <button
          onClick={onEdit}
          className="p-2 text-blue-500 hover:text-blue-600"
          title="Edit"
        >
          ✎
        </button>
        <button
          onClick={onDelete}
          className="p-2 text-red-500 hover:text-red-600"
          title="Delete"
        >
          ✕
        </button>
      </div>
    </div>
  );
}