export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  photo?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Vehicle {
  id: string;
  name: string;
  driverName: string;
  plateNumber: string;
  capacity: number;
  type: string;
  createdAt: string;
}

export interface Schedule {
  id: string;
  destination: string;
  date: string;
  price: number;
  vehicleId: string;
  vehicleName: string;
  seats: number;
  availableSeats: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  scheduleId: string;
  destination: string;
  date: string;
  passengers: number;
  totalPrice: number;
  paymentProof: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  createdAt: string;
}

export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'completed';
