import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, addDoc, doc, updateDoc, deleteDoc, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { db } from '../../utils/firebase';
import { HelpCircle, Plus, Edit2, Trash2, Save, X, MessageCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../Common/Button';
import Modal from '../Common/Modal';

const FaqManagement = () => {
  const [activeSection, setActiveSection] = useState('faq');

  // ── FAQ State ──
  const [faqs, setFaqs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'General' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedFaqId, setExpandedFaqId] = useState(null);

  // ── Feedback State ──
  const [feedbacks, setFeedbacks] = useState([]);

  const faqCategories = ['General', 'Safety', 'Account', 'Forum', 'Technical'];

  // ── FAQ Listener ──
  useEffect(() => {
    const q = query(collection(db, 'faq'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const arr = [];
      snapshot.forEach((docSnap) => arr.push({ id: docSnap.id, ...docSnap.data() }));
      setFaqs(arr);
    });
    return () => unsubscribe();
  }, []);

  // ── Feedback Listener ──
  useEffect(() => {
    const q = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const arr = [];
      snapshot.forEach((docSnap) => arr.push({ id: docSnap.id, ...docSnap.data() }));
      setFeedbacks(arr);
    });
    return () => unsubscribe();
  }, []);

  // ── FAQ CRUD ──
  const openCreateModal = () => {
    setEditingFaq(null);
    setFaqForm({ question: '', answer: '', category: 'General' });
    setIsModalOpen(true);
  };

  const openEditModal = (faq) => {
    setEditingFaq(faq);
    setFaqForm({ question: faq.question, answer: faq.answer, category: faq.category || 'General' });
    setIsModalOpen(true);
  };

  const handleFaqSubmit = async (e) => {
    e.preventDefault();
    if (!faqForm.question.trim() || !faqForm.answer.trim()) return;
    setIsSubmitting(true);

    try {
      if (editingFaq) {
        await updateDoc(doc(db, 'faq', editingFaq.id), {
          question: faqForm.question,
          answer: faqForm.answer,
          category: faqForm.category,
          updatedAt: serverTimestamp()
        });
      } else {
        await addDoc(collection(db, 'faq'), {
          question: faqForm.question,
          answer: faqForm.answer,
          category: faqForm.category,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      setIsModalOpen(false);
      setEditingFaq(null);
      setFaqForm({ question: '', answer: '', category: 'General' });
    } catch (err) {
      console.error('Error saving FAQ:', err);
      alert('Failed to save FAQ entry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteFaq = async (faqId) => {
    if (!window.confirm('Delete this FAQ entry permanently?')) return;
    try {
      await deleteDoc(doc(db, 'faq', faqId));
    } catch (err) {
      console.error('Error deleting FAQ:', err);
    }
  };

  const formatDate = (ts) => {
    if (!ts) return 'N/A';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-4">
      {/* Section Toggle */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
        <button
          onClick={() => setActiveSection('faq')}
          className={`flex items-center gap-2 flex-1 justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
            activeSection === 'faq' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <HelpCircle size={16} /> FAQ Entries ({faqs.length})
        </button>
        <button
          onClick={() => setActiveSection('feedback')}
          className={`flex items-center gap-2 flex-1 justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
            activeSection === 'feedback' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <MessageCircle size={16} /> Feedback ({feedbacks.length})
        </button>
      </div>

      {/* ──────────── FAQ Section ──────────── */}
      {activeSection === 'faq' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <Button onClick={openCreateModal} className="gap-2 text-sm">
              <Plus size={16} /> Add FAQ
            </Button>
          </div>

          {faqs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
              <HelpCircle size={32} className="text-gray-200 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No FAQ entries yet. Click "Add FAQ" to create one.</p>
            </div>
          ) : (
            faqs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all">
                <button
                  onClick={() => setExpandedFaqId(expandedFaqId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-3 p-5 text-left hover:bg-gray-50/50 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <HelpCircle size={16} className="text-purple-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{faq.question}</p>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{faq.category || 'General'}</span>
                    </div>
                  </div>
                  {expandedFaqId === faq.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                </button>

                {expandedFaqId === faq.id && (
                  <div className="px-5 pb-5 border-t border-gray-50">
                    <p className="text-sm text-gray-600 leading-relaxed mt-3 mb-4">{faq.answer}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-400 flex items-center gap-1"><Clock size={10} /> Updated: {formatDate(faq.updatedAt)}</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEditModal(faq)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 transition-all">
                          <Edit2 size={12} /> Edit
                        </button>
                        <button onClick={() => handleDeleteFaq(faq.id)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-500 bg-red-50 hover:bg-red-100 border border-red-100 transition-all">
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* ──────────── Feedback Section ──────────── */}
      {activeSection === 'feedback' && (
        <div className="space-y-3">
          {feedbacks.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
              <MessageCircle size={32} className="text-gray-200 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No feedback received yet.</p>
            </div>
          ) : (
            feedbacks.map((fb) => (
              <div key={fb.id} className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {fb.userName?.charAt(0) || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-gray-900">{fb.userName || 'Anonymous'}</p>
                      <span className="text-[11px] text-gray-400 flex items-center gap-1"><Clock size={10} /> {formatDate(fb.createdAt)}</span>
                    </div>
                    {fb.rating && (
                      <div className="flex items-center gap-0.5 mb-1.5">
                        {[1, 2, 3, 4, 5].map(star => (
                          <span key={star} className={`text-sm ${star <= fb.rating ? 'text-amber-400' : 'text-gray-200'}`}>★</span>
                        ))}
                      </div>
                    )}
                    <p className="text-sm text-gray-600 leading-relaxed">{fb.message}</p>
                    {fb.userEmail && <p className="text-[11px] text-gray-400 mt-2">{fb.userEmail}</p>}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ──────────── FAQ Create/Edit Modal ──────────── */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingFaq ? 'Edit FAQ Entry' : 'Create FAQ Entry'}>
        <form className="space-y-4" onSubmit={handleFaqSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
            <select
              value={faqForm.category}
              onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            >
              {faqCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Question</label>
            <input
              type="text"
              value={faqForm.question}
              onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
              placeholder="e.g., How do I use the SOS feature?"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Answer</label>
            <textarea
              rows="4"
              value={faqForm.answer}
              onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
              placeholder="Write a clear, helpful answer..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : editingFaq ? 'Update FAQ' : 'Create FAQ'}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default FaqManagement;
