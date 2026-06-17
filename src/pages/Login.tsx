import { useState } from 'react';
import { User, Lock, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const roles = ['Perawat', 'Admin IPSRS', 'Teknisi'];

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('Perawat');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Simulate API call for now or connect to backend
      const response = await fetch('/.netlify/functions/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: username, password, role: selectedRole === 'Admin IPSRS' ? 'Admin_IPSRS' : selectedRole })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Store user info
      localStorage.setItem('user', JSON.stringify({ name: username, role: selectedRole }));

      // Redirect based on role
      if (selectedRole === 'Admin IPSRS') {
         navigate('/dashboard');
      } else {
         navigate('/dashboard'); // Currently all go to dashboard for demo
      }

    } catch (err: unknown) {
      setError((err as Error).message || 'An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
      {/* Logo Area */}
      <div className="mb-8 flex flex-col items-center">
        <div className="bg-[#0ea5e9] w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-md">
          <CheckCircle2 className="text-white w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-[#0f172a] mb-2 tracking-tight">SIPEKAL</h1>
        <p className="text-[#475569] text-base">Sistem Pelaporan Kerusakan Alat Medis</p>
      </div>

      {/* Login Card */}
      <div className="bg-[#eff6ff] rounded-2xl shadow-sm border border-[#e2e8f0] w-full max-w-md p-8 relative overflow-hidden">
        {/* subtle background styling could be added here */}

        <h2 className="text-xl font-semibold text-center text-[#0f172a] mb-6">Masuk ke Sistem</h2>

        {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm text-center">
                {error}
            </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Username */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#0f172a] block">Username</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-[#64748b]" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-[#cbd5e1] rounded-xl focus:ring-2 focus:ring-[#0ea5e9] focus:border-[#0ea5e9] bg-white sm:text-sm transition-colors text-[#0f172a]"
                placeholder="Masukkan username"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#0f172a] block">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-[#64748b]" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-[#cbd5e1] rounded-xl focus:ring-2 focus:ring-[#0ea5e9] focus:border-[#0ea5e9] bg-white sm:text-sm transition-colors text-[#0f172a]"
                placeholder="Masukkan password"
                required
              />
            </div>
          </div>

          {/* Role Selection */}
          <div className="space-y-1.5 pt-2">
            <label className="text-sm font-medium text-[#0f172a] block">Pilih Peran</label>
            <div className="grid grid-cols-3 gap-3">
              {roles.map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                    selectedRole === role
                      ? 'bg-[#93c5fd] text-[#0f172a] border border-[#60a5fa] shadow-sm'
                      : 'bg-white text-[#475569] border border-[#cbd5e1] hover:bg-gray-50'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-[#0284c7] hover:bg-[#0369a1] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0ea5e9] transition-colors"
            >
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </div>
        </form>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-sm text-[#64748b]">
        Rumah Sakit Prototype • 2025
      </div>
    </div>
  );
}
