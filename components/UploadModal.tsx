
import React, { useState, useCallback } from 'react';
import { X, UploadCloud, Sparkles, Send } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import type { Post } from '../types';
import { generateCaptionForImage } from '../services/geminiService';
import { fileToBase64 } from '../utils/helpers';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPost: (post: Post) => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onAddPost }) => {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [notifyWhatsApp, setNotifyWhatsApp] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 20 * 1024 * 1024) { // 20MB limit
        setError('File is too large. Max size is 20MB.');
        return;
      }
      setError('');
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleGenerateCaption = async () => {
    if (!file || !file.type.startsWith('image/')) {
      setError('Please select an image to generate a caption.');
      return;
    }
    setIsGenerating(true);
    setError('');
    try {
      const base64Data = await fileToBase64(file);
      const generated = await generateCaptionForImage(base64Data, file.type);
      setCaption(generated);
    } catch (err) {
      setError('Failed to generate caption. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !user) return;

    const newPost: Post = {
      id: `p${Date.now()}`,
      author: user,
      timestamp: 'Just now',
      caption: caption,
      mediaUrl: URL.createObjectURL(file),
      mediaType: file.type.startsWith('image/') ? 'image' : 'video',
      likes: 0,
      comments: 0,
    };

    onAddPost(newPost);
    resetForm();
    onClose();
  };
  
  const resetForm = () => {
    setFile(null);
    setPreview(null);
    setCaption('');
    setNotifyWhatsApp(false);
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] flex flex-col border border-gray-700">
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold text-gray-100">Create Post</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto p-4 space-y-4">
          <div>
            <label htmlFor="file-upload" className="cursor-pointer">
              {preview ? (
                file?.type.startsWith('image/') ? (
                  <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                ) : (
                  <video src={preview} controls className="w-full h-48 rounded-lg" />
                )
              ) : (
                <div className="w-full h-48 border-2 border-dashed border-gray-600 rounded-lg flex flex-col items-center justify-center text-gray-400">
                  <UploadCloud size={48} />
                  <p className="mt-2 text-sm">Click to upload photo or video</p>
                  <p className="text-xs">(Max 20MB)</p>
                </div>
              )}
            </label>
            <input id="file-upload" type="file" accept="image/*,video/*" className="hidden" onChange={handleFileChange} />
          </div>

          <div>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a caption..."
              className="w-full p-2 border border-gray-600 bg-gray-700 text-gray-100 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
              rows={3}
            />
            {file?.type.startsWith('image/') && (
              <button
                type="button"
                onClick={handleGenerateCaption}
                disabled={isGenerating || !file}
                className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:bg-purple-300 transition"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Generate Caption with AI
                  </>
                )}
              </button>
            )}
          </div>
           {error && <p className="text-sm text-red-500">{error}</p>}
          <div className="flex items-center">
            <input
              id="whatsapp-notify"
              type="checkbox"
              checked={notifyWhatsApp}
              onChange={(e) => setNotifyWhatsApp(e.target.checked)}
              className="h-4 w-4 text-orange-600 border-gray-500 rounded focus:ring-orange-500 bg-gray-700"
            />
            <label htmlFor="whatsapp-notify" className="ml-2 block text-sm text-gray-300">
              Notify NACHA WhatsApp groups
            </label>
          </div>
        </form>
        
        <div className="p-4 border-t border-gray-700">
           <button
            type="submit"
            onClick={handleSubmit}
            disabled={!file}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-semibold text-white bg-orange-600 rounded-lg hover:bg-orange-700 disabled:bg-orange-300 transition"
          >
            <Send size={20} />
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;