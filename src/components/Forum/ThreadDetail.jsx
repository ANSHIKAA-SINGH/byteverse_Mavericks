import React, { useState } from 'react';
import { Heart, Clock, ArrowLeft, MoreHorizontal, MessageSquare } from 'lucide-react';
import Button from '../Common/Button';

const ThreadDetail = ({ threadId, onBack }) => {
  const thread = {
    id: threadId,
    title: 'Safety tips for traveling alone at night in the city?',
    author: 'Sarah Johnson',
    category: 'Safety Tips',
    time: '2 hours ago',
    content: 'Hi everyone, I recently started a new part-time job that requires me to commute back to campus around 10 PM. Does anyone have specific tips, routes to avoid, or apps they recommend for staying safe during late-night commutes?',
    likes: 24,
    replies: [
      { id: 1, author: 'Emma W.', time: '1 hour ago', content: 'Always share your live location with a trusted friend or roommate! I use WhatsApp live location feature.', likes: 12 },
      { id: 2, author: 'Priya K.', time: '45 mins ago', content: 'Stick to well-lit main roads, even if it adds 5 minutes to your walk. Never take shortcuts through alleys.', likes: 8 },
    ]
  };

  const [replyText, setReplyText] = useState('');

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors font-medium">
        <ArrowLeft size={16} /> Back to discussions
      </button>

      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary text-white flex items-center justify-center font-bold text-sm shadow-sm shadow-primary/20">{thread.author.charAt(0)}</div>
            <div>
              <p className="text-sm font-bold text-gray-900">{thread.author}</p>
              <div className="flex items-center gap-2 text-[11px] text-gray-400">
                <span className="flex items-center gap-1"><Clock size={10}/> {thread.time}</span>
                <span>•</span>
                <span className="bg-gray-50 px-2 py-0.5 rounded-md font-semibold uppercase tracking-wider text-[10px]">{thread.category}</span>
              </div>
            </div>
          </div>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"><MoreHorizontal size={18}/></button>
        </div>
        <h2 className="text-lg font-extrabold text-gray-900 mb-3">{thread.title}</h2>
        <p className="text-sm text-gray-600 leading-relaxed">{thread.content}</p>
        <div className="flex items-center gap-5 mt-5 pt-5 border-t border-gray-50 text-sm text-gray-400">
          <button className="flex items-center gap-1.5 hover:text-primary transition-colors"><Heart size={16}/> {thread.likes}</button>
          <span className="flex items-center gap-1.5"><MessageSquare size={16}/> {thread.replies.length} replies</span>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-bold text-gray-900 px-1">Replies</p>
        {thread.replies.map(reply => (
          <div key={reply.id} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-pink-50 text-primary flex items-center justify-center font-bold text-xs">{reply.author.charAt(0)}</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{reply.author}</p>
                  <p className="text-[11px] text-gray-400">{reply.time}</p>
                </div>
              </div>
              <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"><MoreHorizontal size={14}/></button>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed ml-[42px]">{reply.content}</p>
            <div className="ml-[42px] mt-3">
              <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-primary transition-colors"><Heart size={12}/> {reply.likes}</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border-2 border-primary/10 p-5">
        <textarea rows="3" placeholder="Write a supportive reply..." value={replyText} onChange={(e) => setReplyText(e.target.value)}
          className="w-full bg-transparent border-0 focus:outline-none text-sm text-gray-700 placeholder-gray-400 resize-none" />
        <div className="flex justify-end mt-3 pt-3 border-t border-gray-50">
          <Button size="sm">Post Reply</Button>
        </div>
      </div>
    </div>
  );
};

export default ThreadDetail;
