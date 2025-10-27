import { useState, useEffect } from 'react';
import { DollarSign, ShoppingBag, Users, Calendar } from 'lucide-react';
import { getBookings, getUsers, getSchedules } from '../utils/storage';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalBookings: 0,
    totalUsers: 0,
    activeSchedules: 0,
  });

  useEffect(() => {
    calculateStats();
  }, []);

  const calculateStats = () => {
    const bookings = getBookings();
    const users = getUsers();
    const schedules = getSchedules();

    const approvedBookings = bookings.filter(b => b.status === 'approved');
    const totalRevenue = approvedBookings.reduce((sum, b) => sum + b.totalPrice, 0);
    const totalUsers = users.filter(u => u.role === 'user').length;
    const activeSchedules = schedules.filter(s => s.status === 'active').length;

    setStats({
      totalRevenue,
      totalBookings: bookings.length,
      totalUsers,
      activeSchedules,
    });
  };

  const statCards = [
    {
      title: 'Total Pendapatan',
      value: `Rp ${stats.totalRevenue.toLocaleString('id-ID')}`,
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Total Pemesanan',
      value: stats.totalBookings.toString(),
      icon: ShoppingBag,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Total User',
      value: stats.totalUsers.toString(),
      icon: Users,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Jadwal Aktif',
      value: stats.activeSchedules.toString(),
      icon: Calendar,
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>
        <p className="text-gray-600 mt-2">Statistik dan ringkasan sistem</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
              <div className={`bg-gradient-to-r ${card.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-medium opacity-90 mb-2">{card.title}</h3>
                <p className="text-3xl font-bold">{card.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Ringkasan Pemesanan</h3>
          <div className="space-y-3">
            {(() => {
              const bookings = getBookings();
              const statusCounts = {
                pending: bookings.filter(b => b.status === 'pending').length,
                approved: bookings.filter(b => b.status === 'approved').length,
                rejected: bookings.filter(b => b.status === 'rejected').length,
                completed: bookings.filter(b => b.status === 'completed').length,
              };

              return (
                <>
                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                    <span className="text-gray-700">Menunggu Validasi</span>
                    <span className="font-bold text-yellow-700">{statusCounts.pending}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Disetujui</span>
                    <span className="font-bold text-green-700">{statusCounts.approved}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="text-gray-700">Ditolak</span>
                    <span className="font-bold text-red-700">{statusCounts.rejected}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Selesai</span>
                    <span className="font-bold text-blue-700">{statusCounts.completed}</span>
                  </div>
                </>
              );
            })()}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Informasi Sistem</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Total Kendaraan</span>
              <span className="font-bold text-gray-800">{(() => {
                const vehicles = JSON.parse(localStorage.getItem('vehicles') || '[]');
                return vehicles.length;
              })()}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Total Jadwal</span>
              <span className="font-bold text-gray-800">{getSchedules().length}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Database</span>
              <span className="font-bold text-green-600">localStorage</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
