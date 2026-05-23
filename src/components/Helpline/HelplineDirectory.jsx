import React, { useState } from 'react';
import HelplineCard from './HelplineCard';
import { Search, PhoneCall } from 'lucide-react';

const HelplineDirectory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [favorites, setFavorites] = useState([1, 4]);

  const helplines = [
    { id: 1, title: 'Women Helpline (Domestic Abuse)', number: '181', category: 'Domestic Violence', description: '24x7 Helpline for women facing domestic violence or abuse.' },
    { id: 2, title: 'National Emergency Number', number: '112', category: 'National Emergency', description: 'Pan-India single emergency number for police, fire, and medical.' },
    { id: 3, title: 'Police Control Room', number: '100', category: 'National Emergency', description: 'Direct line to local police control room.' },
    { id: 4, title: 'NCW Counseling', number: '7827170170', category: 'Mental Health', description: 'National Commission for Women counseling helpline.' },
    { id: 5, title: 'One Stop Centre (Sakhi)', number: '181', category: 'Sexual Assault', description: 'Integrated support for women affected by violence.' },
  ];

  const categories = ['All', 'National Emergency', 'Domestic Violence', 'Mental Health', 'Sexual Assault'];

  const filteredHelplines = helplines.filter(h => {
    const matchesSearch = h.title.toLowerCase().includes(searchTerm.toLowerCase()) || h.number.includes(searchTerm);
    const matchesFilter = filter === 'All' || h.category === filter;
    return matchesSearch && matchesFilter;
  });

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <PhoneCall size={20} className="text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Emergency Helplines</h1>
            <p className="text-sm text-gray-500">Quick access to essential safety & support services.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input type="text" placeholder="Search by name or number..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-gray-400" />
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}
          className="sm:w-52 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-600">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filteredHelplines.length > 0 ? (
          filteredHelplines.map((h) => (
            <HelplineCard key={h.id} {...h} isFavorite={favorites.includes(h.id)} onToggleFavorite={() => toggleFavorite(h.id)} />
          ))
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-400 font-medium">No helplines found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HelplineDirectory;
