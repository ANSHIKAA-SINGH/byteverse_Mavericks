import React, { useState, useEffect, useContext } from 'react';
import { Search, Plus, MessageSquare } from 'lucide-react';
import ThreadList from './ThreadList';
import ThreadDetail from './ThreadDetail';
import Button from '../Common/Button';
import Modal from '../Common/Modal';
import { db } from '../../utils/firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { AuthContext } from '../../context/AuthContext';

// Helper to format timestamp to relative time string
const formatTimeAgo = (timestamp) => {
  if (!timestamp) return 'Just now';
  const seconds = Math.floor((new Date() - timestamp.toDate()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + 'y ago';
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + 'mo ago';
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + 'd ago';
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + 'h ago';
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + 'm ago';
  return Math.floor(seconds) + 's ago';
};

const ForumPage = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedThreadId, setSelectedThreadId] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [threads, setThreads] = useState([]);
  
  // Form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Safety Tips');
  const [newContent, setNewContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['All', 'Safety Tips', 'Share Experience', 'Ask for Help', 'Resources'];

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const postsArray = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        postsArray.push({
          id: doc.id,
          title: data.title,
          author: data.author,
          authorId: data.authorId,
          category: data.category,
          time: formatTimeAgo(data.createdAt),
          preview: data.content,
          replies: data.replies || 0,
          likes: data.likes || 0,
          createdAt: data.createdAt
        });
      });
      setThreads(postsArray);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateDiscussion = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'posts'), {
        title: newTitle,
        content: newContent,
        category: newCategory,
        author: user?.name || 'Anonymous',
        authorId: user?.uid || 'unknown',
        createdAt: serverTimestamp(),
        replies: 0,
        likes: 0
      });
      setIsCreateModalOpen(false);
      setNewTitle('');
      setNewContent('');
      setNewCategory('Safety Tips');
    } catch (error) {
      console.error("Error adding document: ", error);
      alert('Failed to post discussion.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredThreads = activeTab === 'All' ? threads : threads.filter(t => t.category === activeTab);

  return (
    <div className="max-w-7xl mx-auto">
      {selectedThreadId ? (
        <ThreadDetail threadId={selectedThreadId} onBack={() => setSelectedThreadId(null)} />
      ) : (
        <>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <MessageSquare size={20} className="text-secondary" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-gray-900">Community Forum</h1>
                <p className="text-sm text-gray-500">A safe space to share, ask, and support.</p>
              </div>
            </div>
            <Button onClick={() => setIsCreateModalOpen(true)} className="gap-2 text-sm">
              <Plus size={18} /> New Discussion
            </Button>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-56 flex-shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 p-4 sticky top-24">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-300 mb-3 px-3">Categories</p>
                <div className="space-y-0.5">
                  {categories.map(cat => (
                    <button key={cat} onClick={() => setActiveTab(cat)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                        activeTab === cat ? 'gradient-primary text-white shadow-sm shadow-primary/20' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                      }`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="relative mb-4">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input type="text" placeholder="Search discussions..."
                  className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-gray-400" />
              </div>
              <ThreadList threads={filteredThreads} onSelectThread={setSelectedThreadId} />
            </div>
          </div>
        </>
      )}

      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Start a New Discussion">
        <form className="space-y-4" onSubmit={handleCreateDiscussion}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
            <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="What's on your mind?" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
            <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all">
              {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Content</label>
            <textarea rows="4" value={newContent} onChange={(e) => setNewContent(e.target.value)} placeholder="Share your thoughts..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none" required />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Posting...' : 'Post Discussion'}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default ForumPage;
