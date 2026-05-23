import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, doc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { db } from '../../utils/firebase';
import { MessageSquare, Trash2, Search, AlertTriangle, Clock, User } from 'lucide-react';

const formatTimeAgo = (timestamp) => {
  if (!timestamp) return 'Just now';
  const d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const seconds = Math.floor((new Date() - d) / 1000);
  if (seconds < 60) return seconds + 's ago';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return minutes + 'm ago';
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours + 'h ago';
  const days = Math.floor(hours / 24);
  return days + 'd ago';
};

const ContentModeration = () => {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', 'Safety Tips', 'Share Experience', 'Ask for Help', 'Resources'];

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsArr = [];
      snapshot.forEach((docSnap) => {
        postsArr.push({ id: docSnap.id, ...docSnap.data() });
      });
      setPosts(postsArr);
    });
    return () => unsubscribe();
  }, []);

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Delete this post permanently? This cannot be undone.')) return;
    try {
      await deleteDoc(doc(db, 'posts', postId));
    } catch (err) {
      console.error('Error deleting post:', err);
      alert('Failed to delete post.');
    }
  };

  const filteredPosts = posts
    .filter((p) => filterCategory === 'All' || p.category === filterCategory)
    .filter(
      (p) =>
        p.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.author?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Total Posts</p>
          <p className="text-2xl font-extrabold text-gray-900">{posts.length}</p>
        </div>
        {categories.filter(c => c !== 'All').slice(0, 2).map(cat => (
          <div key={cat} className="bg-white rounded-2xl border border-gray-100 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">{cat}</p>
            <p className="text-2xl font-extrabold text-gray-900">{posts.filter(p => p.category === cat).length}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search posts by title, content, or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-gray-400"
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Posts List */}
      <div className="space-y-3">
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <MessageSquare size={32} className="text-gray-200 mx-auto mb-2" />
            <p className="text-sm text-gray-400">No posts found.</p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:border-gray-200 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-full gradient-primary text-white flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-sm shadow-primary/20">
                    {post.author?.charAt(0) || '?'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md uppercase tracking-wider">{post.category}</span>
                      <span className="text-[11px] text-gray-400 flex items-center gap-1"><Clock size={10} /> {formatTimeAgo(post.createdAt)}</span>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1">{post.title}</h3>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{post.content}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[11px] text-gray-400 flex items-center gap-1"><User size={10} /> {post.author}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDeletePost(post.id)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-red-500 bg-red-50 hover:bg-red-100 border border-red-100 transition-all flex-shrink-0"
                >
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ContentModeration;
