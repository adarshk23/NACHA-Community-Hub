
import React from 'react';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import type { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-700">
      <div className="p-4 flex items-center gap-3">
        <img
          src={post.author.avatarUrl}
          alt={post.author.name}
          className="w-11 h-11 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-gray-100">{post.author.name}</p>
          <p className="text-xs text-gray-400">{post.timestamp}</p>
        </div>
      </div>

      {post.mediaType === 'image' ? (
        <img src={post.mediaUrl} alt="Post content" className="w-full h-auto object-cover" />
      ) : (
        <video controls src={post.mediaUrl} className="w-full h-auto" />
      )}

      <div className="p-4">
        <p className="text-gray-300 leading-relaxed">{post.caption}</p>
      </div>

      <div className="px-4 pb-3 border-t border-gray-700 flex justify-between items-center text-gray-400">
        <div className="flex space-x-6">
          <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
            <Heart size={20} />
            <span className="text-sm font-medium">{post.likes}</span>
          </button>
          <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
            <MessageCircle size={20} />
            <span className="text-sm font-medium">{post.comments}</span>
          </button>
        </div>
        <button className="flex items-center gap-2 hover:text-green-500 transition-colors">
          <Share2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default PostCard;