import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans antialiased text-slate-900 w-full overflow-x-hidden">
      {/* TopNavBar */}
      <header className="sticky top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
          <div className="text-2xl font-black tracking-tighter text-emerald-600">HomeHero</div>
          <nav className="hidden md:flex items-center space-x-8">
            <a className="text-emerald-600 border-b-2 border-emerald-600 pb-1 font-semibold" href="#">Services</a>
            <a className="text-slate-600 hover:text-emerald-600 transition-colors" href="#">About us</a>
            <a className="text-slate-600 hover:text-emerald-600 transition-colors" href="#">Careers</a>
            <a className="text-slate-600 hover:text-emerald-600 transition-colors" href="#">Contact us</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 font-semibold text-slate-700 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
              Sign Up
            </button>
            <Link to="/login" className="px-6 py-2 font-semibold text-white bg-emerald-700 rounded-full hover:bg-emerald-800 transition-colors shadow-sm text-center">
              Log In
            </Link>
          </div>
        </div>
      </header>

      <main className="w-full">
        {/* Hero Section */}
        <section className="relative h-[640px] w-full flex items-center justify-center overflow-hidden">
          <img 
            alt="Professional Gardener at work" 
            className="absolute inset-0 w-full h-full object-cover object-center" 
            src="https://images.unsplash.com/photo-1608109704808-62aadbc33a7d?&o=100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"></div>
          <div className="relative z-10 w-full max-w-4xl px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-md">Expert Care for Your Home</h1>
            <p className="max-w-2xl mx-auto text-white text-lg md:text-xl leading-relaxed drop-shadow-sm mb-6 block w-full">
              HomeHero connects homeowners with a network of trusted and verified professionals for all your household needs. From routine maintenance to specialized repairs, we ensure exceptional quality and absolute peace of mind for every corner of your home.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <span className="text-white/90 text-sm bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">Trusted by 50k+ Homes</span>
              <span className="text-white/90 text-sm bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">4.9/5 Service Rating</span>
            </div>
          </div>
        </section>

        {/* Service Grid */}
        <section className="py-16 max-w-7xl mx-auto px-6 w-full">
          <div className="flex justify-between items-end mb-8 w-full">
            <div>
              <h2 className="text-3xl font-bold text-emerald-700 mb-2">Our Services</h2>
              <p className="text-slate-500">Professional assistance for every corner of your house.</p>
            </div>
            <button className="text-emerald-600 font-semibold flex items-center gap-2 hover:underline">
              View All Services <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full">
            {/* Gardening */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-emerald-600 text-3xl">potted_plant</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Gardening</h3>
              <p className="text-sm text-slate-500 w-full block">Pruning, planting, and lawn maintenance.</p>
            </div>

            {/* Handiwork */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-emerald-600 text-3xl">build</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Handiwork</h3>
              <p className="text-sm text-slate-500 w-full block">Mounting, fixing, and light assemblies.</p>
            </div>

            {/* AC Repair */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-emerald-600 text-3xl">ac_unit</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">AC Repair</h3>
              <p className="text-sm text-slate-500 w-full block">Cooling maintenance and expert repairs.</p>
            </div>

            {/* Cleaning */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-emerald-600 text-3xl">cleaning_services</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Cleaning</h3>
              <p className="text-sm text-slate-500 w-full block">Deep cleans and recurring home care.</p>
            </div>

            {/* Petcare */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-md transition-all">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-emerald-600 text-3xl">pets</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">Petcare</h3>
              <p className="text-sm text-slate-500 w-full block">Professional walking and home sitting.</p>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="bg-slate-100 py-16 w-full">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="text-center mb-12 w-full">
              <h2 className="text-3xl font-bold text-emerald-700">Simple steps to a better home</h2>
              <p className="text-slate-500 mt-2">Managing your property shouldn't be a full-time job.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
              <div className="flex flex-col items-center text-center px-4 w-full">
                <div className="text-6xl font-black text-emerald-200 mb-4">01</div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-2">Choose Service</h3>
                <p className="text-slate-600 text-sm w-full max-w-[280px] block leading-normal">
                  Select from our wide range of professional household services.
                </p>
              </div>
              <div className="flex flex-col items-center text-center px-4 w-full">
                <div className="text-6xl font-black text-emerald-200 mb-4">02</div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-2">Pick a Time</h3>
                <p className="text-slate-600 text-sm w-full max-w-[280px] block leading-normal">
                  Schedule a visit that fits perfectly into your busy calendar.
                </p>
              </div>
              <div className="flex flex-col items-center text-center px-4 w-full">
                <div className="text-6xl font-black text-emerald-200 mb-4">03</div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-2">Relaxed Results</h3>
                <p className="text-slate-600 text-sm w-full max-w-[280px] block leading-normal">
                  Sit back while our vetted pros handle everything with care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Gallery Grid */}
        <section className="pt-24 pb-8 max-w-7xl mx-auto px-6 w-full bg-[#006948] rounded-t-3xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full items-stretch p-6">
            {/* Left Image - Big Card Container */}
            <div className="md:col-span-8 relative rounded-2xl overflow-hidden min-h-[300px] md:min-h-[480px] w-full shadow-md">
              <img 
                alt="Happy Family" 
                className="w-full h-full object-cover absolute inset-0" 
                src="https://images.unsplash.com/photo-1758687126864-96b61e1b3af0?"
              />
            </div>

            {/* Right Stacked Column Images */}
            <div className="md:col-span-4 flex flex-col gap-6 w-full">
              <div className="h-[140px] md:h-[228px] relative rounded-2xl overflow-hidden w-full shadow-md">
                <img alt="Clean Kitchen" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1758273705819-87da5a147c22?" />
              </div>
              <div className="h-[140px] md:h-[228px] relative rounded-2xl overflow-hidden w-full shadow-md">
                <img alt="Pet Care Proof" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1686890121534-ddf6ea532c72?" />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Callout Banner Stacked Cleanly Below Images */}
        <section className="max-w-7xl mx-auto px-6 pb-16 w-full bg-[#006948] rounded-b-3xl">
          <div className="text-center flex flex-col items-center justify-center w-full px-6 py-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 block w-full tracking-tight">
              Ready to start?
            </h2>
            
            <p className="text-emerald-100 mb-8 w-full max-w-2xl mx-auto text-base md:text-lg leading-relaxed block">
              Join thousands of homeowners who trust HomeHero for their daily maintenance and specialized care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full">
              <button className="bg-white text-[#006948] px-10 py-3.5 rounded-full font-semibold text-md hover:bg-slate-50 transition-all shadow-md cursor-pointer w-full sm:w-auto">
                Get Started
              </button>
              <button className="border border-white/40 text-white px-10 py-3.5 rounded-full font-semibold text-md hover:bg-white/10 transition-all cursor-pointer w-full sm:w-auto">
                Talk to an Expert
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t bg-slate-50 border-t-slate-200 text-sm text-slate-500">
        <div className="flex flex-col md:flex-row justify-between items-center py-12 px-6 max-w-7xl mx-auto gap-6 w-full">
          <div className="flex flex-col gap-2">
            <div className="text-xl font-bold text-emerald-700">HomeHero</div>
            <p className="block w-full">© 2026 HomeHero. Vetted Care for Every Home.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="hover:text-emerald-600 hover:underline transition-all" href="#">About Us</a>
            <a className="hover:text-emerald-600 hover:underline transition-all" href="#">Terms of Service</a>
            <a className="hover:text-emerald-600 hover:underline transition-all" href="#">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;