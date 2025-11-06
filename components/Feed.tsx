
import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import type { Post, User } from '../types';
import Layout from './Layout';
import PostCard from './PostCard';
import UploadModal from './UploadModal';

const mockUser1: User = {
  id: 'u1',
  name: 'Rohan Sharma',
  email: 'rohan@example.com',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  role: 'user',
};

const mockUser2: User = {
  id: 'u2',
  name: 'Priya Patel',
  email: 'priya@example.com',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
  role: 'user',
};

const initialPosts: Post[] = [
  {
    id: 'p1',
    author: mockUser1,
    timestamp: '2 hours ago',
    caption: 'Beautiful sunset view from Raipur today! #Chhattisgarh',
    mediaUrl: 'https://picsum.photos/seed/nacha1/600/800',
    mediaType: 'image',
    likes: 125,
    comments: 12,
  },
  {
    id: 'p2',
    author: mockUser2,
    timestamp: '5 hours ago',
    caption: 'Our community picnic was a huge success! So much fun. Here is a short clip.',
    mediaUrl: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
    mediaType: 'video',
    likes: 230,
    comments: 34,
  },
    {
    id: 'p3',
    author: mockUser2,
    timestamp: '1 day ago',
    caption: 'Exploring the local markets. The colors are just amazing!',
    mediaUrl: 'https://picsum.photos/seed/nacha2/600/600',
    mediaType: 'image',
    likes: 98,
    comments: 8,
  },
];

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddPost = (newPost: Post) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <Layout>
      <div className="p-2 space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-20 right-5 bg-orange-600 text-white p-4 rounded-full shadow-lg hover:bg-orange-700 transition-transform transform hover:scale-110 z-20"
        aria-label="Create new post"
      >
        <Plus size={24} />
      </button>
      <UploadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddPost={handleAddPost}
      />
    </Layout>
  );
};

export default Feed;
