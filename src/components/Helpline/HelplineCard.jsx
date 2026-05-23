import React from 'react';
import { PhoneCall, Share2, Heart } from 'lucide-react';

const HelplineCard = ({ title, number, category, description, isFavorite, onToggleFavorite }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
      <div className="flex-1 min-w-0">
        <span className="text-[10px] font-bold text-primary bg-pink-50 px-2.5 py-1 rounded-full uppercase tracking-wider">{category}</span>
        <h3 className="text-base font-bold text-gray-900 mt-2">{title}</h3>
        {description && <p className="text-sm text-gray-500 mt-1 leading-relaxed">{description}</p>}
        <p className="text-xl font-mono text-gray-900 mt-2.5 font-extrabold tracking-wide">{number}</p>
      </div>
      <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
        <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 gradient-primary text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
          <PhoneCall size={16} /> Call
        </button>
        <div className="flex gap-2">
          <button className="flex-1 sm:flex-none p-2.5 text-gray-400 border border-gray-200 rounded-xl hover:bg-gray-50 hover:text-gray-600 transition-all"><Share2 size={16} /></button>
          <button onClick={onToggleFavorite} className={`flex-1 sm:flex-none p-2.5 border rounded-xl transition-all ${isFavorite ? 'text-primary border-primary/30 bg-pink-50' : 'text-gray-400 border-gray-200 hover:bg-gray-50'}`}>
            <Heart size={16} className={isFavorite ? 'fill-current' : ''} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelplineCard;
