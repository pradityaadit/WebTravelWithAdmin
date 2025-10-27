import { useState } from 'react';
import { ArrowLeft, Upload, Users, DollarSign, MapPin, Calendar, Check } from 'lucide-react';
import { Schedule, Booking } from '../types';
import { getCurrentUser, getBookings, saveBookings, convertToBase64, getSchedules, saveSchedules } from '../utils/storage';

interface CheckoutProps {
  schedule: Schedule;
  onBack: () => void;
  onSuccess: () => void;
}

export default function Checkout({ schedule, onBack, onSuccess }: CheckoutProps) {
  const [passengers, setPassengers] = useState(1);
  const [paymentProof, setPaymentProof] = useState<string>('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const currentUser = getCurrentUser();

  const totalPrice = schedule.price * passengers;

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.match(/image\/(jpg|jpeg|png)/)) {
        setError('Format foto harus .jpg atau .png');
        return;
      }
      const base64 = await convertToBase64(file);
      setPaymentProof(base64);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!paymentProof) {
      setError('Bukti pembayaran wajib diupload');
      return;
    }

    if (passengers > schedule.availableSeats) {
      setError(`Kursi tersedia hanya ${schedule.availableSeats}`);
      return;
    }

    setLoading(true);

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      userId: currentUser!.id,
      userName: currentUser!.name,
      userEmail: currentUser!.email,
      scheduleId: schedule.id,
      destination: schedule.destination,
      date: schedule.date,
      passengers,
      totalPrice,
      paymentProof,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    const bookings = getBookings();
    bookings.push(newBooking);
    saveBookings(bookings);

    const schedules = getSchedules();
    const scheduleIndex = schedules.findIndex(s => s.id === schedule.id);
    if (scheduleIndex !== -1) {
      schedules[scheduleIndex].availableSeats -= passengers;
      saveSchedules(schedules);
    }

    setLoading(false);
    onSuccess();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Checkout Pemesanan</h2>

          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-gray-800 mb-4">Detail Perjalanan</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-700">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span>{schedule.destination}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span>{new Date(schedule.date).toLocaleDateString('id-ID', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Users className="w-5 h-5 text-blue-600" />
                <span>{schedule.vehicleName}</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jumlah Penumpang
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  min="1"
                  max={schedule.availableSeats}
                  value={passengers}
                  onChange={(e) => setPassengers(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Maksimal {schedule.availableSeats} kursi tersedia
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Harga per orang:</span>
                <span className="font-semibold">Rp {schedule.price.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Jumlah penumpang:</span>
                <span className="font-semibold">{passengers}</span>
              </div>
              <div className="border-t border-gray-300 pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-800">Total Pembayaran:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    Rp {totalPrice.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Bukti Pembayaran <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Upload className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={handlePhotoChange}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  required
                />
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Format: JPG, JPEG, atau PNG
              </p>
              {paymentProof && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2 text-green-700 mb-2">
                    <Check className="w-5 h-5" />
                    <span className="font-medium">Bukti pembayaran berhasil diupload</span>
                  </div>
                  <img src={paymentProof} alt="Preview" className="w-full max-w-xs rounded-lg" />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !paymentProof}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition flex items-center justify-center space-x-2"
            >
              <DollarSign className="w-5 h-5" />
              <span>{loading ? 'Memproses...' : 'Konfirmasi Pemesanan'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
