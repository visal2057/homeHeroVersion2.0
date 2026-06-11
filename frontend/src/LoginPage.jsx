import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Custom Message Box / Toast State
  const [toast, setToast] = useState({
    isVisible: false,
    message: '',
    type: 'success' // 'success' = green, 'error' = red
  });

  const triggerToast = (message, type) => {
    setToast({ isVisible: true, message, type });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          identifier: email, 
          password: password, 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Formats database user roles cleanly (e.g. "SYSTEM_ADMIN" -> "System Admin")
        const formattedRole = data.user.role.replace('_', ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
        
        // Trigger the nice green success box
        triggerToast(`Welcome ${formattedRole}!`, 'success');

        // Save the logged-in username to local storage dynamically
        localStorage.setItem('adminUsername', data.user.username);

        const userRole = data.user.role;

        // Wait exactly 2 seconds, hide the box, and then change pages seamlessly
        setTimeout(() => {
          setToast(prev => ({ ...prev, isVisible: false }));
          
          if (userRole === 'SYSTEM_ADMIN') {
              navigate('/admin/system');
          } else if (userRole === 'VERIFICATION_ADMIN') {
              navigate('/admin/verify');
          } else {
              navigate('/dashboard'); 
          }
        }, 2000);

      } else {
        // Trigger red alert box on bad login inputs
        triggerToast(data.message || 'Invalid username/email or password.', 'error');
      }
    } catch (error) {
      console.error('Network Error:', error);
      // Trigger red alert box instead of the native browser alert
      triggerToast('Could not connect to the authentication backend server. Is it running?', 'error');
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-white box-border font-sans relative overflow-x-hidden">
      
      {/* ==================== FIXED & CORRECTED CUSTOM MESSAGE BOX ==================== */}
      <div 
        style={{ left: '50%', transform: 'translateX(-50%)' }}
        className={`fixed top-5 z-50 flex items-center gap-3 px-6 py-3.5 rounded-xl shadow-xl border transition-all duration-300 ease-out min-w-[280px] w-max max-w-[90vw] ${
          toast.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
        } ${
          toast.type === 'success' 
            ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
            : 'bg-rose-50 border-rose-200 text-rose-900'
        }`}
      >
        {/* Animated pulsing status indicator dot */}
        <span className={`w-2.5 h-2.5 rounded-full animate-pulse shrink-0 ${
          toast.type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'
        }`}></span>
        
        {/* Output Message Context */}
        <p className="text-sm font-semibold tracking-wide m-0 whitespace-nowrap">
          {toast.message}
        </p>

        {/* CSS Loading Spinner (Shows on green success toast during suspension delay) */}
        {toast.type === 'success' && (
          <div className="w-4 h-4 border-2 border-emerald-800/20 border-t-emerald-600 rounded-full animate-spin shrink-0 ml-1"></div>
        )}
      </div>
      {/* ============================================================================== */}

      {/* Split Panels Body Container */}
      <div className="flex flex-1 w-full flex-col lg:flex-row">
        
        {/* LEFT PANEL: Form Inputs */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between py-10 bg-white box-border">
          
          {/* Logo Header Anchor */}
          <div className="w-full max-w-[440px] mx-auto px-6 text-left box-border">
            <span className="text-2xl font-black tracking-tighter text-[#006948] inline-block cursor-pointer" onClick={() => navigate('/')}>
              HomeHero
            </span>
          </div>

          {/* Core Central Form Block */}
          <div className="w-full max-w-[440px] mx-auto my-auto p-6 text-left box-border">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Welcome back</h1>
              <p className="text-slate-500 text-sm font-normal">Step into your managed home experience.</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-5">
              {/* Username or Email Input Field */}
              <div className="flex flex-col space-y-2 w-full">
                <label className="text-xs font-bold text-slate-700 tracking-wide uppercase" htmlFor="email">
                  Username or Email Address
                </label>
                <input 
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-[#006948] focus:ring-1 focus:ring-[#006948] bg-white text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all box-border" 
                  id="email" 
                  type="text" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password Input Field */}
              <div className="flex flex-col space-y-2 w-full">
                <div className="flex justify-between items-center w-full">
                  <label className="text-xs font-bold text-slate-700 tracking-wide uppercase" htmlFor="password">
                    Password
                  </label>
                  <a className="text-xs font-bold text-[#006948] hover:underline transition-colors" href="#">Forgot password?</a>
                </div>
                <input 
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-[#006948] focus:ring-1 focus:ring-[#006948] bg-white text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all box-border" 
                  id="password" 
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Keep Me Signed In Checkbox */}
              <div className="flex items-center gap-3 pt-1 w-full justify-start">
                <input className="w-4 h-4 rounded border-slate-300 text-[#006948] accent-[#006948] cursor-pointer" id="remember" type="checkbox" />
                <label className="text-xs font-semibold text-slate-600 cursor-pointer select-none" htmlFor="remember">Keep me signed in</label>
              </div>

              {/* Submit Button */}
              <button className="w-full py-3 bg-[#006948] hover:bg-[#005137] text-white font-bold rounded-lg shadow-sm transition-all text-sm cursor-pointer mt-2 block box-border" type="submit">
                Sign In
              </button>
            </form>

            {/* Split Decorative Rule */}
            <div className="relative my-8 w-full flex items-center justify-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
              <span className="relative px-4 bg-white text-[10px] uppercase tracking-widest font-bold text-slate-400">Or continue with</span>
            </div>

            {/* Google Authentication Utility */}
            <button type="button" className="w-full flex items-center justify-center gap-2.5 py-3 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 transition-all cursor-pointer text-sm font-bold text-slate-700 shadow-none box-border">
              <span className="w-4 h-4 rounded-full bg-amber-500 inline-block"></span>
              <span>Sign in with Google</span>
            </button>

            {/* Registration Redirection link */}
            <div className="mt-8 text-center w-full block">
              <p className="text-xs font-medium text-slate-500">
                New to HomeHero? <a className="text-[#006948] font-bold hover:underline ml-1" href="#">Create an account</a>
              </p>
            </div>
          </div>

          <div className="hidden lg:block h-10"></div>
        </div>

        {/* RIGHT PANEL: Image Cover Display */}
        <div className="hidden lg:block lg:w-1/2 relative bg-slate-900 min-h-full">
          <img alt="Modern Interior" className="absolute inset-0 w-full h-full object-cover" src="https://images.unsplash.com/photo-1676136449197-babffb1125f0?auto=format&fit=crop&w=1200&q=80" />
          <div className="absolute inset-0 bg-black/15"></div>
          <div className="absolute bottom-20 left-16 right-16 text-white z-10 text-left max-w-[80%]">
            <h2 className="text-4xl font-bold mb-4 leading-tight tracking-tight block w-full">Elevate your living experience.</h2>
            <p className="text-base font-normal text-white/90 leading-relaxed block w-full">Experience the gold standard in home management. Professional care, meticulously curated for the modern homeowner.</p>
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="bg-slate-50 border-t border-slate-200 py-6 w-full box-border">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 max-w-7xl mx-auto gap-4 w-full">
          <div className="flex flex-col gap-0.5 items-center md:items-start text-center md:text-left">
            <span className="text-sm font-bold text-emerald-800">HomeHero</span>
            <p className="text-xs text-slate-500">© 2026 HomeHero. Redefining home management.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-slate-500">
            <a className="hover:text-emerald-600 font-medium transition-colors" href="#">Legal</a>
            <a className="hover:text-emerald-600 font-medium transition-colors" href="#">Privacy</a>
            <a className="hover:text-emerald-600 font-medium transition-colors" href="#">Cookies</a>
            <a className="hover:text-emerald-600 font-medium transition-colors" href="#">Support</a>
            <a className="hover:text-emerald-600 font-medium transition-colors" href="#">Security</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default LoginPage;