import { useState} from 'react';
import { useNavigate } from 'react-router-dom';
// Import the shared component from your new components folder
import {GlobalToast} from '../components/GlobalToast';

const mockLinks = [
  { label: 'Overview', href: '#', active: true },
  { label: 'Verifications', href: '#' },
  { label: 'Disputes', href: '#' },
  { label: 'System Logs', href: '#' },
];

function VerifyAdminDashboard() {
  const navigate = useNavigate();
  
  // FIXED: Lazy initialization reads localStorage immediately on mount without triggering an effect error
  const [adminName] = useState(() => {
    return localStorage.getItem('adminUsername') || 'verify_admin';
  });
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Global State for Custom Toast System
  const [toast, setToast] = useState({ show: false, isVisible: false, type: 'success', message: '' });

  // Universal Call Trigger Rule to execute dynamic notifications anywhere
  const triggerToast = (message, type = 'success', duration = 2500) => {
    setToast({ show: true, isVisible: false, type, message });
    
    setTimeout(() => {
      setToast(prev => ({ ...prev, isVisible: true }));
    }, 20);

    setTimeout(() => {
      setToast(prev => ({ ...prev, isVisible: false }));
      setTimeout(() => setToast(prev => ({ ...prev, show: false })), 300);
    }, duration);
  };

  const handleReviewDocs = (providerName) => {
    triggerToast(`Viewing profile data for ${providerName}`, 'success');
  };

  const handleResolveDispute = (disputeId) => {
    triggerToast(`Failed to open mediation terminal for ${disputeId}`, 'error');
  };

  // --- LOGOUT HANDLER TRIGGERING THE ALERT ---
  const handleLogout = () => {
    triggerToast('Logging out...', 'success', 2000);
    setTimeout(() => navigate('/login'), 2300);
  };

  return (
    <div className="bg-[#f8fafc] text-[#064E3B] min-h-screen flex flex-col font-sans relative">
      
      {/* Single-point rendering layout integration hook using GlobalToast */}
      <GlobalToast toast={toast} />

      {/* --- ADMINISTRATIVE TOP NAVIGATION BAR --- */}
      <header className="bg-[#064E3B] text-white sticky top-0 z-40 shadow-md">
        <div className="flex justify-between items-center w-full px-6 py-3 max-w-[1280px] mx-auto">
          <div className="flex items-center gap-4">
            <span className="text-lg font-black tracking-tight text-white">HomeHero</span>
            <div className="h-4 w-[1px] bg-slate-700 hidden sm:block"></div>
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase hidden sm:block">
              Verification Console
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {mockLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  link.active ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg text-white hover:text-white hover:bg-slate-800 transition-colors relative">
              <span className="material-symbols-outlined text-xl">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full"></span>
            </button>
            
            <div className="h-6 w-[1px] bg-slate-800 mx-1"></div>
            
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-800 transition-all focus:outline-none"
              >
                <img alt="Admin Profile" className="w-7 h-7 rounded-lg object-cover ring-2 ring-slate-800" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgOWAGhbPMBxSvMRDNdvrQyzOBooLiTycTjcgjaAXD2bGLEbyNSy-DID13amZuj5Y1BW-1YAJKiVNilWFR8U1SWZkyEt_EA-UItv4TQR6BJSQTlQ--EbRSuF6g1_4hxBHPR8JvR9QDasWYITQBCX0UohKLrdKuhCrovLB-Af74FQyIqoAOUbsoSziuVW26ap33QXGMlC9SqvKsRIRJuLm-B2VTymIOqrywOC0nkpNq7hb68W8L7b-8iKBTODxrnQp-EUOiQJVk4Gc" />
                <div className="hidden sm:block text-left max-w-[120px]">
                  <p className="text-xs font-bold text-white truncate leading-tight">{adminName}</p>
                </div>
                <span className="material-symbols-outlined text-slate-400 text-sm">keyboard_arrow_down</span>
              </button>

              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)}></div>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-20">
                    <div className="px-3 py-2 border-b border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account:</p>
                      <p className="text-xs font-semibold text-slate-700 truncate mt-0.5">{adminName}</p>
                    </div>
                    <button 
                      onClick={() => { setIsDropdownOpen(false); handleLogout(); }}
                      className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-bold text-error hover:bg-red-50 transition-colors text-left"
                    >
                      <span className="material-symbols-outlined text-base">logout</span>
                      <span>Log out</span>
                    </button>
                  </div>
                </                >
              )}
            </div>
          </div>
        </div>
      </header>

      {/* --- MAIN PAGE CONTENT --- */}
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="material-symbols-outlined text-[#191c1e] text-[28px]">verified_user</span>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-green-50 text-green-700 rounded-full">+12%</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Pending Verifications</p>
            <p className="text-2xl font-black text-[#191c1e] mt-1">24</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="material-symbols-outlined text-error text-[28px]">gavel</span>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-red-50 text-error rounded-full">Urgent</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Open Disputes</p>
            <p className="text-2xl font-black text-[#191c1e] mt-1">8</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="material-symbols-outlined text-slate-600 text-[28px]">group</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Active Providers</p>
            <p className="text-2xl font-black text-[#191c1e] mt-1">850</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="material-symbols-outlined text-[#191c1e] text-[28px]">analytics</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Verification Rate</p>
            <p className="text-2xl font-black text-[#191c1e] mt-1">92%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-[#191c1e] tracking-tight">Pending Reviews</h2>
              <button className="text-[#191c1e] text-xs font-bold hover:underline">View All Queue</button>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center gap-4 hover:border-slate-300 transition-all duration-200 shadow-sm">
                <img alt="Kasun avatar" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV2z_XR4I31IVaxi2pn8NIIyjdMr53hrGCY8LXVZk-91YDODFMLTOUsJW4LuzidD9h0e6YNOn8M1NKSBrS76usCiR-JRYvsGwRiD8JAZk1TgtKHhtBgl83GI5h4RJd_q2SgEZpArwKU502AS_AlinmH8Du4ASerVB1vWd8n0sHbFidmYNv_fhKoTZiuDqOjibdPPYTDdY-Y8CX8IE7shwQej0du8IgE3sEJNe-89D5fexcikuD2fq7UlC1lALxL55GtiKFpm0p8GE" />
                <div className="flex-grow min-w-0">
                  <h3 className="font-bold text-sm text-[#191c1e] truncate">Kasun Dissanayake</h3>
                  <div className="flex items-center gap-1 text-slate-500 text-xs my-0.5">
                    <span className="material-symbols-outlined text-[14px]">plumbing</span>
                    <span className="font-medium">Plumbing Specialist</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium">Applied: Oct 24, 2026</p>
                </div>
                <button onClick={() => handleReviewDocs("Kasun Dissanayake")} className="px-4 py-1.5 bg-[#191c1e] text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm">
                  Review Docs
                </button>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-center gap-4 hover:border-slate-300 transition-all duration-200 shadow-sm">
                <img alt="Sarah avatar" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5WrxM7dPEnU4vx6T4o9TREd8NItYwefqLHXW2KF-t_suBKIvO90O1V0Mi3IigRbrlbvvBvsqWb0YerXoJYS3u99MuEHqiQrSHi9hg7EdvkP8hai7vnEbAual_jvzKjr1YSR58ed1ZMLs1awQE96YD7ThNLAQlfp5OWocXRm9A4BgyVenbK4lMUC1zMxXilwOXRo13hRaiLb_JzajTd5ffvGSTD4T6iSqonSz1jmYFv4Vy-TqhvRVUSdZVgagOHufQ7j_NlrfHZCw" />
                <div className="flex-grow min-w-0">
                  <h3 className="font-bold text-sm text-[#191c1e] truncate">Sarah Miller</h3>
                  <div className="flex items-center gap-1 text-slate-500 text-xs my-0.5">
                    <span className="material-symbols-outlined text-[14px]">electrical_services</span>
                    <span className="font-medium">Electrical Engineer</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium">Applied: Oct 25, 2026</p>
                </div>
                <button onClick={() => handleReviewDocs("Sarah Miller")} className="px-4 py-1.5 bg-[#191c1e] text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm">
                  Review Docs
                </button>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-[#191c1e] tracking-tight">Active Platform Disputes</h2>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-error rounded-full"></span>
                <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">4 Action Required</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-xl border border-slate-100 flex flex-col gap-3 hover:border-red-200 transition-all duration-200 relative overflow-hidden shadow-sm">
                <div className="absolute top-0 left-0 h-1 w-full bg-error"></div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded tracking-wide">#DS-9201</span>
                    <h3 className="font-bold text-sm text-[#191c1e] mt-1">Service Quality Issue</h3>
                  </div>
                  <span className="text-error font-bold text-xs flex items-center gap-1 bg-red-50 px-2 py-0.5 rounded-lg">
                    <span className="material-symbols-outlined text-[14px]">warning</span> Urgent
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 py-2 border-y border-slate-100">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Provider</p>
                    <p className="text-xs font-bold text-slate-700">John's HVAC</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Client</p>
                    <p className="text-xs font-bold text-slate-700">Alice Peterson</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-slate-500 italic max-w-[70%] truncate">"AC unit leaking water onto floor after..."</p>
                  <button onClick={() => handleResolveDispute("DS-9201")} className="px-3 py-1 border border-slate-300 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50 transition-all">
                    Resolve
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-white mt-12 border-t border-slate-100">
        <div className="w-full py-4 px-6 flex flex-col md:flex-row justify-between items-center max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-2">
            <span className="text-xs font-bold text-[#191c1e] uppercase tracking-wider">HomeHero Trust Engine</span>
            <p className="text-[11px] text-slate-400">© 2026 HomeHero Trusted Care. All rights reserved.</p>
          </div>
          <nav className="flex items-center gap-4 mt-2 md:mt-0">
            <a className="text-[11px] font-medium text-slate-400 hover:text-[#191c1e] underline" href="#">Privacy Policy</a>
            <a className="text-[11px] font-medium text-slate-400 hover:text-[#191c1e] underline" href="#">Terms of Service</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default VerifyAdminDashboard;