import { useState, useEffect } from 'react';
import { initializeStorage, getCurrentUser } from './utils/storage';
import { isAdmin } from './utils/auth';
import { Schedule } from './types';

import Login from './components/Login';
import Register from './components/Register';
import UserDashboard from './components/UserDashboard';
import Checkout from './components/Checkout';
import UserProfile from './components/UserProfile';
import UserBookings from './components/UserBookings';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './components/AdminDashboard';
import AdminSchedules from './components/AdminSchedules';
import AdminBookings from './components/AdminBookings';
import AdminVehicles from './components/AdminVehicles';
import AdminUsers from './components/AdminUsers';

type AuthView = 'login' | 'register';
type UserView = 'dashboard' | 'checkout' | 'profile' | 'bookings';
type AdminView = 'dashboard' | 'schedules' | 'bookings' | 'vehicles' | 'users';

function App() {
  const [authView, setAuthView] = useState<AuthView>('login');
  const [userView, setUserView] = useState<UserView>('dashboard');
  const [adminView, setAdminView] = useState<AdminView>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);

  useEffect(() => {
    initializeStorage();
    const user = getCurrentUser();
    if (user) {
      setIsAuthenticated(true);
      setIsAdminUser(user.role === 'admin');
    }
  }, []);

  const handleLoginSuccess = () => {
    const user = getCurrentUser();
    setIsAuthenticated(true);
    setIsAdminUser(user?.role === 'admin');
  };

  const handleRegisterSuccess = () => {
    setAuthView('login');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdminUser(false);
    setAuthView('login');
    setUserView('dashboard');
    setAdminView('dashboard');
  };

  const handleBooking = (schedule: Schedule) => {
    setSelectedSchedule(schedule);
    setUserView('checkout');
  };

  const handleCheckoutSuccess = () => {
    setUserView('dashboard');
    setSelectedSchedule(null);
  };

  if (!isAuthenticated) {
    if (authView === 'login') {
      return (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onSwitchToRegister={() => setAuthView('register')}
        />
      );
    } else {
      return (
        <Register
          onRegisterSuccess={handleRegisterSuccess}
          onSwitchToLogin={() => setAuthView('login')}
        />
      );
    }
  }

  if (isAdminUser) {
    return (
      <AdminLayout
        currentView={adminView}
        onNavigate={(view) => setAdminView(view as AdminView)}
        onLogout={handleLogout}
      >
        {adminView === 'dashboard' && <AdminDashboard />}
        {adminView === 'schedules' && <AdminSchedules />}
        {adminView === 'bookings' && <AdminBookings />}
        {adminView === 'vehicles' && <AdminVehicles />}
        {adminView === 'users' && <AdminUsers />}
      </AdminLayout>
    );
  }

  if (userView === 'checkout' && selectedSchedule) {
    return (
      <Checkout
        schedule={selectedSchedule}
        onBack={() => {
          setUserView('dashboard');
          setSelectedSchedule(null);
        }}
        onSuccess={handleCheckoutSuccess}
      />
    );
  }

  if (userView === 'profile') {
    return <UserProfile onBack={() => setUserView('dashboard')} />;
  }

  if (userView === 'bookings') {
    return <UserBookings onBack={() => setUserView('dashboard')} />;
  }

  return (
    <UserDashboard
      onLogout={handleLogout}
      onBooking={handleBooking}
      onNavigate={(view) => setUserView(view as UserView)}
    />
  );
}

export default App;
