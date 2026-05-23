import React from 'react';
import { Shield, ArrowRight } from 'lucide-react';

const WelcomeCard = () => {
  return (
    <div className="gradient-primary rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-white/5 rounded-full blur-3xl translate-y-1/2" />
      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-white/60 text-sm font-medium mb-1">Good morning 👋</p>
          <h2 className="text-2xl font-extrabold">Welcome back, Jane!</h2>
          <p className="text-white/70 text-sm mt-1.5">Stay safe, stay connected. Here's what's happening today on campus.</p>
        </div>
        <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-300 flex items-center gap-2 flex-shrink-0">
          Quick SOS <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default WelcomeCard;
