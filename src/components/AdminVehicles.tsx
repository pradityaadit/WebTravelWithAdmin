import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Car } from 'lucide-react';
import { Vehicle } from '../types';
import { getVehicles, saveVehicles } from '../utils/storage';

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    driverName: '',
    plateNumber: '',
    capacity: 0,
    type: '',
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = () => {
    setVehicles(getVehicles());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const allVehicles = getVehicles();

    if (editingId) {
      const index = allVehicles.findIndex(v => v.id === editingId);
      if (index !== -1) {
        allVehicles[index] = {
          ...allVehicles[index],
          ...formData,
        };
      }
    } else {
      const newVehicle: Vehicle = {
        id: `vehicle-${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString(),
      };
      allVehicles.push(newVehicle);
    }

    saveVehicles(allVehicles);
    loadVehicles();
    resetForm();
  };

  const handleEdit = (vehicle: Vehicle) => {
    setEditingId(vehicle.id);
    setFormData({
      name: vehicle.name,
      driverName: vehicle.driverName,
      plateNumber: vehicle.plateNumber,
      capacity: vehicle.capacity,
      type: vehicle.type,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Yakin ingin menghapus kendaraan ini?')) {
      const allVehicles = getVehicles();
      const updated = allVehicles.filter(v => v.id !== id);
      saveVehicles(updated);
      loadVehicles();
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      driverName: '',
      plateNumber: '',
      capacity: 0,
      type: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Manajemen Kendaraan</h2>
          <p className="text-gray-600 mt-2">Kelola data kendaraan travel</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          <Plus className="w-5 h-5" />
          <span>Tambah Kendaraan</span>
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              {editingId ? 'Edit Kendaraan' : 'Tambah Kendaraan'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Kendaraan</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Toyota Hiace"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Sopir</label>
                <input
                  type="text"
                  value={formData.driverName}
                  onChange={(e) => setFormData({ ...formData, driverName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Budi Santoso"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Plat Nomor</label>
                <input
                  type="text"
                  value={formData.plateNumber}
                  onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="B 1234 XYZ"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kapasitas</label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="12"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Kendaraan</label>
                <input
                  type="text"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Minibus"
                  required
                />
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nama Kendaraan</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sopir</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Plat Nomor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kapasitas</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jenis</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {vehicles.map(vehicle => (
              <tr key={vehicle.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <Car className="w-4 h-4 text-gray-400" />
                    <span className="font-medium text-gray-800">{vehicle.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{vehicle.driverName}</td>
                <td className="px-6 py-4 text-gray-600 font-mono">{vehicle.plateNumber}</td>
                <td className="px-6 py-4 text-gray-600">{vehicle.capacity} kursi</td>
                <td className="px-6 py-4 text-gray-600">{vehicle.type}</td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(vehicle)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(vehicle.id)}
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
        {vehicles.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Belum ada kendaraan tersedia
          </div>
        )}
      </div>
    </div>
  );
}
