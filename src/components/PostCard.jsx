import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react';

export default function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Fallback for user profile picture
  const userPfp = post?.userPfp || "https://placehold.co/100x100/f5f5f5/cccccc?text=U";
  // Fallback for post image
  const postPhoto = post?.photo || "https://placehold.co/600x400/eeeeee/333333?text=Post+Image";
  
  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };
  
  // Format the timestamp to be user-friendly, like "2 hours ago"
  const formattedDate = post.timestamp 

  return (
    <div className="mx-auto w-full max-w-sm rounded-xl overflow-hidden bg-white shadow-xl border border-gray-100 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={userPfp}
            alt={`${post.username}'s profile`}
            className="w-10 h-10 rounded-full object-cover border-2 border-pink-500 p-[2px]"
          />
          <span className="font-semibold text-gray-800">{post.username}</span>
        </div>
        <button className="text-gray-500 hover:text-gray-900 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ellipsis"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
        </button>
      </div>

      {/* Image */}
      <div className="relative w-full aspect-square">
        <img
          src={postPhoto}
          alt="post"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between p-4 text-gray-700">
        <div className="flex gap-4">
          <button onClick={handleLike} className="group transition-transform transform hover:scale-110">
            <Heart
              className={`w-6 h-6 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-700'}`}
            />
          </button>
          <button className="group transition-transform transform hover:scale-110">
            <MessageCircle className="w-6 h-6 group-hover:fill-gray-700" />
          </button>
          <button className="group transition-transform transform hover:scale-110">
            <Send className="w-6 h-6 group-hover:fill-gray-700" />
          </button>
        </div>
        <button onClick={handleSave} className="group transition-transform transform hover:scale-110">
          <Bookmark
            className={`w-6 h-6 transition-colors ${isSaved ? 'fill-gray-700 text-gray-700' : 'text-gray-700'}`}
          />
        </button>
      </div>

      {/* Post Info */}
      <div className="px-4 pb-4 text-sm space-y-2">
        {/* Like Count */}
        <p className="font-semibold text-gray-800">
          {isLiked ? '1' : '0'} like{isLiked ? '' : 's'}
        </p>
        
        {/* Caption */}
        <p className="text-gray-800">
          <span className="font-semibold">{post.username}</span> {post.title}
        </p>

        {/* Timestamp */}
        <p className="text-gray-400 text-xs uppercase">
          {formattedDate}
        </p>
      </div>
    </div>
  );
}
