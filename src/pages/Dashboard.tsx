import { useEffect, useState } from 'react';
import {
  FileText,
  Clock,
  Settings,
  CheckCircle,
  AlertTriangle,
  ChevronRight,
  LogOut,
  CheckCircle2,
  Grid
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    menunggu: 0,
    diproses: 0,
    selesai: 0
  });
  const [recentReports, setRecentReports] = useState<Array<{id: string, title: string, location: string, priority: string, status: string}>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  // Get user from local storage
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : { name: 'User', role: 'Admin IPSRS' };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch('/.netlify/functions/dashboard');
        if (response.ok) {
          const data = await response.json();
          setStats(data.stats);
          setRecentReports(data.recentReports);
        } else {
           setError('Gagal memuat data dashboard (API error)');
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setError('Terjadi kesalahan saat memuat data dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'darurat': return 'bg-red-100 text-red-700';
      case 'tinggi': return 'bg-orange-100 text-orange-700';
      case 'menengah': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
      return <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">Loading...</div>;
  }

  if (error) {
      return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm max-w-md w-full text-center">
            <AlertTriangle className="w-12 h-12 text-[#ef4444] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-[#0f172a] mb-2">Gagal Memuat Data</h2>
            <p className="text-[#64748b] mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-[#0ea5e9] text-white py-2 px-4 rounded-xl font-medium hover:bg-[#0284c7] transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-10">
      {/* Header */}
      <header className="bg-white border-b border-[#e2e8f0] sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#0ea5e9] w-8 h-8 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="text-white w-5 h-5" />
            </div>
            <div>
                <h1 className="text-lg font-bold text-[#0f172a] leading-none">SIPEKAL</h1>
                <p className="text-xs text-[#64748b]">Sistem Pelaporan Kerusakan</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-[#0f172a]">{user.name || 'username'}</p>
              <p className="text-xs text-[#64748b]">{user.role} • IPSRS</p>
            </div>
            <button
                onClick={handleLogout}
                className="p-2 text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">

        {/* Welcome Banner */}
        <div className="bg-[#dbeafe] rounded-2xl p-6 border border-[#bfdbfe]">
          <h2 className="text-xl font-bold text-[#0f172a] mb-1 flex items-center gap-2">
            Selamat Siang, {user.name || 'username'}! 👋
          </h2>
          <p className="text-[#334155]">Berikut ringkasan pelaporan kerusakan fasilitas hari ini.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#eff6ff] rounded-2xl p-5 border border-[#bfdbfe] flex justify-between items-start">
            <div>
              <FileText className="w-5 h-5 text-[#3b82f6] mb-3" />
              <p className="text-sm font-medium text-[#475569]">Total Tiket</p>
            </div>
            <span className="text-2xl font-bold text-[#0f172a]">{stats.total}</span>
          </div>
          <div className="bg-[#eff6ff] rounded-2xl p-5 border border-[#bfdbfe] flex justify-between items-start">
            <div>
              <Clock className="w-5 h-5 text-[#ca8a04] mb-3" />
              <p className="text-sm font-medium text-[#475569]">Menunggu</p>
            </div>
            <span className="text-2xl font-bold text-[#0f172a]">{stats.menunggu}</span>
          </div>
          <div className="bg-[#eff6ff] rounded-2xl p-5 border border-[#bfdbfe] flex justify-between items-start">
            <div>
              <Settings className="w-5 h-5 text-[#0ea5e9] mb-3" />
              <p className="text-sm font-medium text-[#475569]">Diproses</p>
            </div>
            <span className="text-2xl font-bold text-[#0f172a]">{stats.diproses}</span>
          </div>
          <div className="bg-[#eff6ff] rounded-2xl p-5 border border-[#bfdbfe] flex justify-between items-start">
            <div>
              <CheckCircle className="w-5 h-5 text-[#10b981] mb-3" />
              <p className="text-sm font-medium text-[#475569]">Selesai</p>
            </div>
            <span className="text-2xl font-bold text-[#0f172a]">{stats.selesai}</span>
          </div>
        </div>

        {/* Priority Alert */}
        <div className="bg-[#fee2e2] rounded-2xl p-5 border border-[#fecaca] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex gap-3">
            <AlertTriangle className="w-6 h-6 text-[#ef4444] shrink-0" />
            <div>
              <h3 className="font-bold text-[#b91c1c]">Prioritas Tinggi!</h3>
              <p className="text-sm text-[#991b1b]">2 laporan memerlukan perhatian segera</p>
            </div>
          </div>
          <button className="bg-[#b91c1c] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#991b1b] transition-colors whitespace-nowrap flex items-center justify-center gap-2">
             <AlertTriangle className="w-4 h-4" /> Lihat Detail
          </button>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Quick Actions */}
          <div className="space-y-4">
             <h3 className="text-lg font-bold text-[#0f172a]">Aksi Cepat</h3>

             <button className="w-full bg-white rounded-2xl p-5 border border-[#e2e8f0] shadow-sm hover:border-[#0ea5e9] hover:shadow-md transition-all flex items-center justify-between group text-left">
                 <div className="flex items-center gap-4">
                     <div className="bg-[#f0f9ff] p-3 rounded-full text-[#0ea5e9] group-hover:bg-[#0ea5e9] group-hover:text-white transition-colors">
                         <CheckCircle className="w-6 h-6" />
                     </div>
                     <div>
                         <h4 className="font-semibold text-[#0f172a]">Verifikasi Tiket</h4>
                         <p className="text-sm text-[#64748b]">2 tiket menunggu verifikasi</p>
                     </div>
                 </div>
                 <ChevronRight className="w-5 h-5 text-[#cbd5e1] group-hover:text-[#0ea5e9] transition-colors" />
             </button>

             <button className="w-full bg-white rounded-2xl p-5 border border-[#e2e8f0] shadow-sm hover:border-[#0ea5e9] hover:shadow-md transition-all flex items-center justify-between group text-left">
                 <div className="flex items-center gap-4">
                     <div className="bg-[#f0f9ff] p-3 rounded-full text-[#0ea5e9] group-hover:bg-[#0ea5e9] group-hover:text-white transition-colors">
                         <Grid className="w-6 h-6" />
                     </div>
                     <div>
                         <h4 className="font-semibold text-[#0f172a]">Dashboard Monitoring</h4>
                         <p className="text-sm text-[#64748b]">Lihat semua laporan</p>
                     </div>
                 </div>
                 <ChevronRight className="w-5 h-5 text-[#cbd5e1] group-hover:text-[#0ea5e9] transition-colors" />
             </button>
          </div>

          {/* Recent Reports */}
          <div className="space-y-4">
             <h3 className="text-lg font-bold text-[#0f172a]">Laporan Terbaru</h3>

             <div className="space-y-3">
                 {recentReports.map((report, idx) => (
                     <div key={idx} className="bg-white rounded-2xl p-5 border border-[#e2e8f0] shadow-sm hover:shadow-md transition-shadow">
                         <div className="flex justify-between items-start mb-2">
                             <div>
                                 <h4 className="font-semibold text-[#0f172a]">{report.title}</h4>
                                 <p className="text-xs text-[#64748b] mt-1">{report.id} • {report.location}</p>
                             </div>
                             <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getPriorityColor(report.priority)}`}>
                                 {report.priority}
                             </span>
                         </div>
                         <div className="flex items-center gap-2 mt-4 text-sm text-[#475569]">
                             <div className="w-2 h-2 rounded-full bg-[#ca8a04]"></div>
                             <span>{report.status}</span>
                         </div>
                     </div>
                 ))}
             </div>
          </div>
        </div>

      </main>
    </div>
  );
}
