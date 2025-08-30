import React, { useState } from 'react'
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react'

const ContentFeed = ({ posts, searchQuery }) => {
  const [likedPosts, setLikedPosts] = useState(new Set())

  const handleLike = (postId) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Content Feed</h1>
        <div className="flex space-x-2">
          <button className="glass-effect px-4 py-2 rounded-lg text-sm text-white hover:bg-white/10 transition-colors">
            Latest
          </button>
          <button className="glass-effect px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
            Trending
          </button>
          <button className="glass-effect px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
            Following
          </button>
        </div>
      </div>

      {searchQuery && (
        <div className="glass-effect rounded-lg p-4 border border-white/10">
          <p className="text-sm text-gray-300">
            Showing results for "<span className="text-blue-400">{searchQuery}</span>"
          </p>
        </div>
      )}

      <div className="grid gap-6">
        {posts.map((post) => (
          <div key={post.id} className="glass-effect rounded-xl p-6 border border-white/10 card-hover">
            {/* Post Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img
                  src={post.avatar}
                  alt={post.author}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h3 className="font-medium text-white">{post.author}</h3>
                  <p className="text-sm text-gray-400">{post.timestamp}</p>
                </div>
              </div>
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <MoreHorizontal className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Post Content */}
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-white mb-2">{post.title}</h2>
              <p className="text-gray-300 text-sm leading-relaxed">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
              <div className="mb-4 rounded-lg overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full border border-blue-500/30"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Post Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-center space-x-6">
                <button
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center space-x-2 transition-colors ${
                    likedPosts.has(post.id) ? 'text-pink-400' : 'text-gray-400 hover:text-pink-400'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                  <span className="text-sm">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                </button>
                
                <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                
                <button className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span className="text-sm">{post.shares}</span>
                </button>
              </div>
              
              <button className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ContentFeed