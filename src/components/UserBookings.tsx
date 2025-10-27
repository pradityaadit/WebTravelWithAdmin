import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, DollarSign, Image as ImageIcon, X, Trash2 } from 'lucide-react';
import { Booking } from '../types';
import { getBookings, getCurrentUser, saveBookings } from '../utils/storage';

interface UserBookingsProps {
  onBack: () => void;
}

export default function UserBookings({ onBack }: UserBookingsProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const allBookings = getBookings();
    const userBookings = allBookings.filter(b => b.userId === currentUser?.id);
    setBookings(userBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      completed: 'bg-blue-100 text-blue-800',
    };

    const labels = {
      pending: 'Menunggu Validasi',
      approved: 'Disetujui',
      rejected: 'Ditolak',
      completed: 'Selesai',
    };

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const handleDelete = (bookingId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus pesanan ini?')) {
      const allBookings = getBookings();
      const updatedBookings = allBookings.filter(b => b.id !== bookingId);
      saveBookings(updatedBookings);
      loadBookings();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-6 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Riwayat Pemesanan</h2>

          {bookings.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Belum Ada Pesanan</h3>
              <p className="text-gray-500">Anda belum melakukan pemesanan</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{booking.destination}</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-gray-600 text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(booking.date).toLocaleDateString('id-ID', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600 text-sm">
                          <Users className="w-4 h-4" />
                          <span>{booking.passengers} penumpang</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600 text-sm">
                          <DollarSign className="w-4 h-4" />
                          <span className="font-semibold text-blue-600">Rp {booking.totalPrice.toLocaleString('id-ID')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      {getStatusBadge(booking.status)}
                      {booking.status === 'completed' && (
                        <button
                          onClick={() => handleDelete(booking.id)}
                          className="flex items-center space-x-1 text-red-600 hover:text-red-700 text-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Hapus</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Bukti Pembayaran:</p>
                    <button
                      onClick={() => setSelectedImage(booking.paymentProof)}
                      className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm"
                    >
                      <ImageIcon className="w-4 h-4" />
                      <span>Lihat Bukti Pembayaran</span>
                    </button>
                  </div>

                  <div className="text-xs text-gray-500 mt-4">
                    Dipesan pada: {new Date(booking.createdAt).toLocaleString('id-ID')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={selectedImage}
              alt="Bukti Pembayaran"
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}
