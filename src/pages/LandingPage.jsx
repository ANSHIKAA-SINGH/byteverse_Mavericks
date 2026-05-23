import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, PhoneCall, ArrowRight, Heart, Sparkles, Lock, MapPin, Star, ChevronRight } from 'lucide-react';
import Button from '../components/Common/Button';
import Navbar from '../components/Navigation/Navbar';

const LandingPage = () => {
  const features = [
    {
      icon: PhoneCall,
      title: 'Emergency Contacts',
      description: 'One-tap access to national and state-level emergency helplines and campus security numbers.',
      color: 'from-pink-500 to-rose-500',
      bg: 'bg-pink-50',
    },
    {
      icon: Users,
      title: 'Safe Community',
      description: 'Connect with verified peers, share experiences, and get advice in a safe, moderated forum.',
      color: 'from-blue-500 to-indigo-500',
      bg: 'bg-blue-50',
    },
    {
      icon: Lock,
      title: 'Verified Network',
      description: 'College-ID verified members ensure you are always interacting with real, trusted students.',
      color: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50',
    },
    {
      icon: MapPin,
      title: 'Nearby Safety',
      description: 'Find safe zones, police stations, and trusted contacts near your real-time location.',
      color: 'from-amber-500 to-orange-500',
      bg: 'bg-amber-50',
    },
  ];

  const testimonials = [
    { name: 'Priya S.', college: 'NIT Patna', text: 'SecureShe gave me the confidence to commute late from my internship. The community is incredibly supportive.', avatar: 'P' },
    { name: 'Ananya K.', college: 'IIT Delhi', text: 'The emergency helpline directory is a lifesaver. I saved key numbers within seconds of signing up.', avatar: 'A' },
    { name: 'Riya M.', college: 'BITS Pilani', text: 'The forum helped me connect with other women who shared similar experiences. I no longer feel alone.', avatar: 'R' },
  ];

  const stats = [
    { value: '10,000+', label: 'Women Protected' },
    { value: '500+', label: 'Colleges Covered' },
    { value: '24/7', label: 'Helpline Access' },
    { value: '50+', label: 'Partner NGOs' },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative gradient-hero pt-28 lg:pt-36 pb-20 lg:pb-32 px-4 sm:px-6 lg:px-8">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-pink-100 rounded-full px-4 py-1.5 text-sm font-medium text-gray-600">
                <Sparkles size={14} className="text-primary" />
                <span>Trusted by 10,000+ college women</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
                Your Safety,<br />
                Your Community,<br />
                <span className="text-gradient">Your Voice</span>
              </h1>

              <p className="text-lg text-gray-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                A dedicated platform for college women to access safety resources, connect with a supportive community, and get immediate help — anytime, anywhere.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/signup">
                  <Button size="lg" className="w-full sm:w-auto gap-2">
                    Get Started Free <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/helpline">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 border-danger/30 text-danger hover:bg-danger/5 hover:border-danger">
                    <PhoneCall size={18} /> Emergency Helpline
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                {/* Floating cards */}
                <div className="w-72 sm:w-80 bg-white rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-100 p-8 animate-float">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/25">
                    <Shield className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Always Protected</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">Real-time safety tools designed specifically for college women, by college women.</p>
                  <div className="mt-6 flex items-center gap-2">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-amber-400 fill-amber-400" />)}
                    <span className="text-xs text-gray-400 ml-1">4.9/5</span>
                  </div>
                </div>
                {/* Accent floating badge */}
                <div className="absolute -bottom-4 -left-6 bg-white rounded-2xl shadow-xl border border-gray-100 px-5 py-3 flex items-center gap-3" style={{animation: 'float 7s ease-in-out infinite 1s'}}>
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Shield size={18} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">ID Verified</p>
                    <p className="text-[11px] text-gray-400">College verified network</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl lg:text-4xl font-extrabold text-gradient">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Features</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">Everything you need to feel secure</h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">Comprehensive safety tools built with care, designed for the challenges college women face every day.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-pointer">
                  <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={22} className={`bg-gradient-to-br ${feature.color} bg-clip-text`} style={{color: feature.color.includes('pink') ? '#ec4899' : feature.color.includes('blue') ? '#3b82f6' : feature.color.includes('emerald') ? '#10b981' : '#f59e0b'}} />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Testimonials</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">Loved by thousands of women</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 gradient-primary rounded-full flex items-center justify-center text-white font-bold text-sm">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.college}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto gradient-primary rounded-3xl p-10 lg:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-4 relative">Ready to feel safer on campus?</h2>
          <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto relative">Join thousands of women who are building a safer college experience together.</p>
          <Link to="/signup" className="relative">
            <button className="bg-white text-gray-900 font-bold px-8 py-3.5 rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2">
              Create Free Account <ChevronRight size={18} />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center shadow-sm">
              <Shield className="text-white" size={16} />
            </div>
            <span className="text-lg font-bold text-gray-900">Secure<span className="text-gradient">She</span></span>
          </div>
          <p className="text-sm text-gray-400">
            © 2026 SecureShe. Made with <Heart className="inline text-danger w-3.5 h-3.5 fill-danger" /> for women's safety.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
