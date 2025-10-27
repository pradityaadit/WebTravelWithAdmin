import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Calendar, MapPin } from 'lucide-react';
import { Schedule, Vehicle } from '../types';
import { getSchedules, saveSchedules, getVehicles } from '../utils/storage';

export default function AdminSchedules() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    destination: '',
    date: '',
    price: 0,
    vehicleId: '',
    seats: 0,
    status: 'active' as 'active' | 'inactive',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setSchedules(getSchedules());
    setVehicles(getVehicles());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const vehicle = vehicles.find(v => v.id === formData.vehicleId);
    if (!vehicle) {
      alert('Pilih kendaraan');
      return;
    }

    const allSchedules = getSchedules();

    if (editingId) {
      const index = allSchedules.findIndex(s => s.id === editingId);
      if (index !== -1) {
        allSchedules[index] = {
          ...allSchedules[index],
          ...formData,
          vehicleName: vehicle.name,
          seats: formData.seats,
        };
      }
    } else {
      const newSchedule: Schedule = {
        id: `schedule-${Date.now()}`,
        ...formData,
        vehicleName: vehicle.name,
        availableSeats: formData.seats,
        createdAt: new Date().toISOString(),
      };
      allSchedules.push(newSchedule);
    }

    saveSchedules(allSchedules);
    loadData();
    resetForm();
  };

  const handleEdit = (schedule: Schedule) => {
    setEditingId(schedule.id);
    setFormData({
      destination: schedule.destination,
      date: schedule.date,
      price: schedule.price,
      vehicleId: schedule.vehicleId,
      seats: schedule.seats,
      status: schedule.status,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Yakin ingin menghapus jadwal ini?')) {
      const allSchedules = getSchedules();
      const updated = allSchedules.filter(s => s.id !== id);
      saveSchedules(updated);
      loadData();
    }
  };

  const resetForm = () => {
    setFormData({
      destination: '',
      date: '',
      price: 0,
      vehicleId: '',
      seats: 0,
      status: 'active',
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Manajemen Jadwal</h2>
          <p className="text-gray-600 mt-2">Kelola jadwal perjalanan travel</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          <Plus className="w-5 h-5" />
          <span>Tambah Jadwal</span>
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              {editingId ? 'Edit Jadwal' : 'Tambah Jadwal'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Destinasi</label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Harga (Rp)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kendaraan</label>
                <select
                  value={formData.vehicleId}
                  onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                >
                  <option value="">Pilih Kendaraan</option>
                  {vehicles.map(v => (
                    <option key={v.id} value={v.id}>{v.name} - {v.plateNumber}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Kursi</label>
                <input
                  type="number"
                  value={formData.seats}
                  onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="active">Aktif</option>
                  <option value="inactive">Tidak Aktif</option>
                </select>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
                >
                  {editingId ? 'Update' : 'Simpan'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 rounded-lg transition"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Destinasi</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tanggal</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Harga</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kendaraan</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kursi</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {schedules.map(schedule => (
              <tr key={schedule.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="font-medium text-gray-800">{schedule.destination}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {new Date(schedule.date).toLocaleDateString('id-ID')}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-800">Rp {schedule.price.toLocaleString('id-ID')}</td>
                <td className="px-6 py-4 text-gray-600">{schedule.vehicleName}</td>
                <td className="px-6 py-4 text-gray-600">{schedule.availableSeats}/{schedule.seats}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    schedule.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {schedule.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(schedule)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(schedule.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {schedules.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Belum ada jadwal tersedia
          </div>
        )}
      </div>
    </div>
  );
}
