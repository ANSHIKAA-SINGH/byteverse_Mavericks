import React from 'react';
import { MessageSquare, Heart, Clock } from 'lucide-react';

const ThreadList = ({ threads, onSelectThread }) => {
  return (
    <div className="space-y-3">
      {threads.map((thread) => (
        <div key={thread.id} onClick={() => onSelectThread(thread.id)}
          className="bg-white rounded-2xl border border-gray-100 p-5 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 hover:border-primary/20 transition-all duration-300">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl gradient-primary text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-sm shadow-primary/20">
              {thread.author.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md uppercase tracking-wider">{thread.category}</span>
                <span className="text-[11px] text-gray-400 flex items-center gap-1"><Clock size={10}/> {thread.time}</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1 leading-snug">{thread.title}</h3>
              <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{thread.preview}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                <span className="flex items-center gap-1"><MessageSquare size={13}/> {thread.replies}</span>
                <span className="flex items-center gap-1"><Heart size={13}/> {thread.likes}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ThreadList;
