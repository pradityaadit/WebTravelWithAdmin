import { useState, useEffect } from 'react';
import { Calendar, DollarSign, Users, MapPin, LogOut } from 'lucide-react';
import { Schedule } from '../types';
import { getSchedules, getCurrentUser } from '../utils/storage';
import { logout } from '../utils/auth';

interface UserDashboardProps {
  onLogout: () => void;
  onBooking: (schedule: Schedule) => void;
  onNavigate: (view: string) => void;
}

export default function UserDashboard({ onLogout, onBooking, onNavigate }: UserDashboardProps) {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [currentUser] = useState(() => getCurrentUser());

  useEffect(() => {
    loadSchedules();
  }, []);

  const loadSchedules = () => {
    const allSchedules = getSchedules();
    const activeSchedules = allSchedules.filter(s => s.status === 'active');
    setSchedules(activeSchedules);
  };

  const handleLogout = () => {
    logout();
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Travel Booking</h1>
              <p className="text-sm text-gray-600">Selamat datang, {currentUser?.name}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('bookings')}
              className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Riwayat Pesanan
            </button>
            <button
              onClick={() => onNavigate('profile')}
              className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Profil
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Jadwal Travel Tersedia</h2>
          <p className="text-gray-600">Pilih destinasi dan waktu perjalanan Anda</p>
        </div>

        {schedules.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Belum Ada Jadwal</h3>
            <p className="text-gray-500">Jadwal travel belum tersedia. Silakan cek kembali nanti.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schedules.map((schedule) => (
              <div
                key={schedule.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-5 h-5" />
                    <h3 className="text-xl font-bold">{schedule.destination}</h3>
                  </div>
                  <p className="text-blue-100 text-sm">{schedule.vehicleName}</p>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span>{new Date(schedule.date).toLocaleDateString('id-ID', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-700">
                    <Users className="w-5 h-5 text-gray-400" />
                    <span>{schedule.availableSeats} / {schedule.seats} kursi tersedia</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-700">
                    <DollarSign className="w-5 h-5 text-gray-400" />
                    <span className="text-2xl font-bold text-blue-600">
                      Rp {schedule.price.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <button
                    onClick={() => onBooking(schedule)}
                    disabled={schedule.availableSeats === 0}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
                  >
                    {schedule.availableSeats === 0 ? 'Kursi Penuh' : 'Pesan Sekarang'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
