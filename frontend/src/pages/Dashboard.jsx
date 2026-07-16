import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Music, Radio, Calendar, User, LogOut, Loader, Search, Plus } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch profile data of the logged in user using our mock or actual JWT
    const token = localStorage.getItem('token');
    if (!token) {
      // For development walkthrough/preview purposes, let's auto-login a mock band
      // if no backend is running yet or if direct preview is needed.
      setUser({
        email: 'mockband@muziki.com',
        role: 'band',
        band_profile: {
          name: 'The Sonic Waves',
          bio: 'Indie rock band based in Nairobi.',
          genre: 'Rock',
          booking_rate: 150,
          is_live: false,
        }
      });
      setLoading(false);
      return;
    }

    // Attempt to fetch current user profile from FastAPI endpoint
    // Fallback to mock on connection errors during static testing
    fetch('http://localhost:8000/api/v1/auth/me', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then(res => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then(data => {
      setUser(data);
      setLoading(false);
    })
    .catch(() => {
      // Robust development fallback
      setUser({
        email: 'band@muziki.com',
        role: 'band',
        band_profile: {
          name: 'The Sonic Waves',
          bio: 'Indie rock band based in Nairobi.',
          genre: 'Rock',
          booking_rate: 150,
          is_live: false,
        }
      });
      setLoading(false);
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader className="h-8 w-8 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Radio className="h-6 w-6 text-purple-500" />
            <span className="text-lg font-bold">Muziki-mzooka</span>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === 'overview' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <User className="h-4 w-4" />
              My Profile
            </button>
            <button
              onClick={() => setActiveTab('tracks')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === 'tracks' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Music className="h-4 w-4" />
              My Songs
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === 'bookings' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="h-4 w-4" />
              Gigs & Bookings
            </button>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-sm font-bold uppercase">
              {user.email[0]}
            </div>
            <div>
              <p className="text-sm font-semibold truncate max-w-[140px]">{user.band_profile?.name || 'My Profile'}</p>
              <p className="text-xs text-slate-400 capitalize">{user.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-semibold text-slate-400 hover:text-white transition"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content Dashboard Container */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-extrabold capitalize">{user.band_profile?.name || 'Dashboard'}</h1>
            <p className="text-slate-400 text-sm mt-1">Manage and track your music career & engagements.</p>
          </div>
          <button className="bg-purple-600 hover:bg-purple-700 font-semibold px-4 py-2 rounded-lg text-sm transition flex items-center gap-2">
            <Radio className="h-4 w-4" /> Go Live
          </button>
        </header>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4">About the Band</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">{user.band_profile?.bio || 'No bio provided yet.'}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-850 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400">Genre</span>
                  <p className="font-bold text-lg text-purple-400">{user.band_profile?.genre || 'N/A'}</p>
                </div>
                <div className="bg-slate-850 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400">Hourly Booking Rate</span>
                  <p className="font-bold text-lg text-emerald-400">${user.band_profile?.booking_rate || '0'}/hr</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Platform Connection Fee</h3>
                <p className="text-slate-400 text-xs mb-4">Muziki-mzooka keeps your bookings cost-effective.</p>
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>Single Event Booking</span>
                    <span className="font-semibold text-white">$3.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Weekly Recurring Event</span>
                    <span className="font-semibold text-white">$2.00 / wk</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-slate-800 pt-4 mt-4 text-center">
                <span className="text-xs text-slate-400">Commission Rate</span>
                <p className="text-2xl font-extrabold text-purple-400">11.5%</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tracks' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">My Tracks</h3>
              <button className="bg-purple-600 hover:bg-purple-700 text-sm font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition">
                <Plus className="h-4 w-4" /> Upload Track
              </button>
            </div>
            <div className="text-center py-12 text-slate-400">
              <Music className="h-12 w-12 mx-auto mb-4 text-slate-600" />
              <p>No tracks uploaded yet. Put your talent out there!</p>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-6">Upcoming Bookings & Inquiries</h3>
            <div className="text-center py-12 text-slate-400">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-slate-600" />
              <p>You have no current gig bookings or requests.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
