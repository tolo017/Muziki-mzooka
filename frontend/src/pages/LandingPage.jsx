import React from 'react';
import { Link } from 'react-router-dom';
import { Music, Radio, Calendar, Heart, Search, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
      {/* Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="h-8 w-8 text-purple-500 animate-pulse" />
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Muziki-mzooka
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#how-it-works" className="hover:text-white transition">How it Works</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition">
              Log in
            </Link>
            <Link to="/signup" className="bg-purple-600 hover:bg-purple-700 text-sm font-semibold px-4 py-2 rounded-lg transition">
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -z-10" />
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            The Ultimate Live Platform for <br />
            <span className="bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Independent Bands
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Stream your studio music, host custom live gig experiences directly to fans, and connect easily with clubs, restaurants, and corporates to book your next live gig. Fully transparent, cheaper subscriptions, and direct earnings.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup" className="bg-purple-600 hover:bg-purple-700 text-lg font-semibold px-8 py-4 rounded-xl transition shadow-lg shadow-purple-600/30">
              Start Your Band Account
            </Link>
            <Link to="/discover" className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-lg font-semibold px-8 py-4 rounded-xl transition">
              Discover Bands
            </Link>
          </div>
        </section>

        {/* Value Proposition Grid */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-900">
          <h2 className="text-3xl font-extrabold text-center mb-16">Designed for Bands, Fans & Venues</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 mb-6">
                <Music className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Host & Stream Audio</h3>
              <p className="text-slate-400 leading-relaxed">
                Upload and host all your songs on a secure, self-hosted system. Share clean link audio directly to fans without third-party platform cuts.
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 mb-6">
                <Radio className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Custom Live Gigs</h3>
              <p className="text-slate-400 leading-relaxed">
                Host live-streamed concerts. Fans can purchase digital tickets directly at cheaper prices. Flexible and fast streaming using RTMP/HLS.
              </p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-400 mb-6">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Direct Venue Booking</h3>
              <p className="text-slate-400 leading-relaxed">
                Connect seamlessly with corporates, clubs, and restaurants. Bands set rates, accept direct booking inquiries, and manage schedules securely.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing & Transparency */}
        <section id="pricing" className="bg-slate-900/30 border-t border-slate-900 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-center mb-6">Cheaper & More Flexible Subscriptions</h2>
            <p className="text-center text-slate-400 max-w-2xl mx-auto mb-16">
              Unlike traditional streaming networks that take heavy platform cuts, we keep our operations transparent with industry-lowest fees.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Fan Subscription */}
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider bg-emerald-400/10 px-3 py-1 rounded-full">Fans</span>
                  <h3 className="text-2xl font-bold mt-4 mb-2">Micro-Genre & Sitewide</h3>
                  <p className="text-slate-400 text-sm mb-6">Choose how you support the ecosystem.</p>
                  <ul className="space-y-3 text-slate-300 text-sm mb-8">
                    <li className="flex items-center gap-2">✓ Pay low-cost subscription only for the music genres you listen to.</li>
                    <li className="flex items-center gap-2">✓ Support live bands directly with an 11.5% overall commission structure.</li>
                    <li className="flex items-center gap-2">✓ Access high-quality audio streams and real-time gig notifications.</li>
                  </ul>
                </div>
                <div className="text-center">
                  <span className="text-3xl font-extrabold">$2.99</span>
                  <span className="text-slate-400 text-sm"> / month (Base Sitewide)</span>
                </div>
              </div>

              {/* Band & Venue Booking */}
              <div className="bg-slate-900 border border-purple-900/40 p-8 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="text-purple-400 text-xs font-semibold uppercase tracking-wider bg-purple-400/10 px-3 py-1 rounded-full">Bands & Venues</span>
                  <h3 className="text-2xl font-bold mt-4 mb-2">Platform Connection Pricing</h3>
                  <p className="text-slate-400 text-sm mb-6">No premium monthly overheads to start receiving bookings.</p>
                  <ul className="space-y-3 text-slate-300 text-sm mb-8">
                    <li className="flex items-center gap-2">✓ Direct band profiles with booking rates displayed.</li>
                    <li className="flex items-center gap-2">✓ Low flat fee: just $3 paid to the platform per single event booking.</li>
                    <li className="flex items-center gap-2">✓ Only $2 weekly recurring for clubs, pubs, and restaurant residencies.</li>
                  </ul>
                </div>
                <div className="text-center">
                  <span className="text-3xl font-extrabold">$0</span>
                  <span className="text-slate-400 text-sm"> / month base (Pay per connection)</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-10 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Muziki-mzooka. Built for the future of independent live music.</p>
      </footer>
    </div>
  );
}
