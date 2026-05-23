import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Mail } from 'lucide-react';
import Button from '../Common/Button';

const EmailVerification = () => {
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (e, index) => {
    const val = e.target.value;
    if (isNaN(val)) return;
    const newOtp = [...otp];
    newOtp[index] = val.slice(-1);
    setOtp(newOtp);
    if (val && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handleVerify = (e) => { e.preventDefault(); navigate('/dashboard'); };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="flex items-center justify-center gap-2.5 mb-2">
          <div className="w-9 h-9 gradient-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
            <Shield className="text-white" size={18} />
          </div>
          <span className="text-xl font-bold text-gray-900">Secure<span className="text-gradient">She</span></span>
        </div>
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
          <Mail className="text-primary" size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Verify your email</h1>
          <p className="mt-2 text-sm text-gray-500">We've sent a 6-digit code to your email. Enter it below to continue.</p>
        </div>

        <form className="space-y-8" onSubmit={handleVerify}>
          <div className="flex justify-center gap-3">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(ref) => inputRefs.current[i] = ref}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className="w-12 h-14 text-center text-xl font-bold bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            ))}
          </div>
          <Button type="submit" className="w-full" size="lg">Verify & Continue</Button>
        </form>

        <div className="space-y-2">
          <p className="text-sm text-gray-500">Didn't receive it? <button type="button" className="font-semibold text-primary hover:text-pink-600 transition-colors">Resend code</button></p>
          <Link to="/signup" className="text-sm text-gray-400 hover:text-gray-600 transition-colors block">← Back to Sign up</Link>
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;
