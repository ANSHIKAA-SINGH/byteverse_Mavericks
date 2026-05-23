import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff } from 'lucide-react';
import Button from '../Common/Button';
import { AuthContext } from '../../context/AuthContext';

const SignUp = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', college: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { signup } = useContext(AuthContext);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    setIsSubmitting(true);
    try {
      await signup(formData.email, formData.password, formData.name);
      navigate('/dashboard'); // or to '/verify-email' if implementing email verification flow
    } catch (err) {
      setError(err.message || 'Failed to create an account');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Jane Doe' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@university.edu' },
    { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210' },
    { name: 'college', label: 'College / University', type: 'text', placeholder: 'National Institute of Technology Patna' },
  ];

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 gradient-primary relative overflow-hidden items-center justify-center p-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        <div className="relative text-center text-white space-y-6 max-w-md">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
            <Shield className="text-white" size={30} />
          </div>
          <h2 className="text-3xl font-extrabold">Join SecureShe today</h2>
          <p className="text-white/70 text-lg leading-relaxed">Create your account and join a community of empowered women building a safer campus experience.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-gray-50 overflow-y-auto">
        <div className="w-full max-w-md space-y-8 py-8">
          <div className="lg:hidden flex items-center justify-center gap-2.5 mb-4">
            <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
              <Shield className="text-white" size={18} />
            </div>
            <span className="text-xl font-bold text-gray-900">Secure<span className="text-gradient">She</span></span>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Create your account</h1>
            <p className="mt-2 text-sm text-gray-500">Already have an account? <Link to="/login" className="font-semibold text-primary hover:text-pink-600 transition-colors">Log in</Link></p>
          </div>

          {error && <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-xl">{error}</div>}

          <form className="space-y-4" onSubmit={handleSignup}>
            {fields.map(f => (
              <div key={f.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                <input type={f.type} name={f.name} required placeholder={f.placeholder} value={formData[f.name]} onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-gray-400" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} name="password" required placeholder="Create a strong password" value={formData.password} onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-gray-400 pr-11" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
              <input type="password" name="confirmPassword" required placeholder="Re-enter password" value={formData.confirmPassword} onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder-gray-400" />
            </div>
            <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
              <input type="checkbox" required className="w-4 h-4 mt-0.5 rounded border-gray-300 text-primary focus:ring-primary/50" />
              <span className="text-sm text-gray-500">I agree to the <a href="#" className="text-primary font-medium">Terms of Service</a> and <a href="#" className="text-primary font-medium">Privacy Policy</a></span>
            </label>
            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
