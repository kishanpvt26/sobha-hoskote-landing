'use client';

import { useState, useEffect } from 'react';

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [leads, setLeads] = useState<any[]>([]);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === (process.env.NEXT_PUBLIC_ADMIN_USERNAME || 'admin') && password === (process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'Kishan01')) {
      setIsLoggedIn(true);
      fetchLeads();
    } else {
      setError('Invalid credentials');
    }
  };

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/admin/leads');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setLeads(data || []);
    } catch (err) {
      console.error('Error fetching leads:', err);
      // Fallback to sample data if API fails for testing
      setLeads([
        {
          id: '1',
          created_at: new Date().toISOString(),
          name: 'Sample Lead',
          phone: '+919999999999',
          email: 'sample@example.com',
          type: 'lead'
        }
      ]);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-background">
        <div className="glassmorphism p-8 rounded-3xl w-full max-w-md">
          <h1 className="text-3xl font-serif font-bold mb-6 text-gold-gradient text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-white/70 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                required
              />
            </div>
            <div>
              <label className="block text-white/70 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                required
              />
            </div>
            {error && <p className="text-red-400">{error}</p>}
            <button
              type="submit"
              className="w-full gold-gradient text-black font-semibold py-3 rounded-xl"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-gold-gradient">Admin Dashboard</h1>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="glassmorphism px-6 py-3 rounded-xl"
          >
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="glassmorphism p-6 rounded-2xl">
            <div className="text-3xl font-bold text-gold">{leads.length}</div>
            <div className="text-white/60">Total Leads</div>
          </div>
          <div className="glassmorphism p-6 rounded-2xl">
            <div className="text-3xl font-bold text-gold">{leads.filter((l) => l.type === 'lead').length}</div>
            <div className="text-white/60">New Leads</div>
          </div>
          <div className="glassmorphism p-6 rounded-2xl">
            <div className="text-3xl font-bold text-gold">{leads.filter((l) => l.type === 'book-site-visit').length}</div>
            <div className="text-white/60">Site Visits</div>
          </div>
          <div className="glassmorphism p-6 rounded-2xl">
            <div className="text-3xl font-bold text-gold">{leads.filter((l) => l.type?.includes('download')).length}</div>
            <div className="text-white/60">Downloads</div>
          </div>
        </div>

        <div className="glassmorphism rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-bold">Leads</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-4 text-white/60">Date</th>
                  <th className="text-left p-4 text-white/60">Name</th>
                  <th className="text-left p-4 text-white/60">Phone</th>
                  <th className="text-left p-4 text-white/60">Email</th>
                  <th className="text-left p-4 text-white/60">Type</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead, idx) => (
                  <tr key={idx} className="border-b border-white/5">
                    <td className="p-4">{new Date(lead.created_at).toLocaleString()}</td>
                    <td className="p-4 font-medium">{lead.name}</td>
                    <td className="p-4">{lead.phone}</td>
                    <td className="p-4">{lead.email || '-'}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full bg-gold/20 text-gold text-sm">
                        {lead.type || 'lead'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
