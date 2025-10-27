import { User } from '../types';
import { getUsers, saveUsers, getCurrentUser, setCurrentUser } from './storage';

export const register = async (
  email: string,
  name: string,
  password: string,
  photo?: string
): Promise<{ success: boolean; message: string }> => {
  const users = getUsers();

  if (users.some((u) => u.email === email)) {
    return { success: false, message: 'Email sudah terdaftar' };
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    email,
    name,
    password,
    photo,
    role: 'user',
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  return { success: true, message: 'Registrasi berhasil' };
};

export const login = (
  email: string,
  password: string
): { success: boolean; message: string; user?: User } => {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return { success: false, message: 'Email atau password salah' };
  }

  setCurrentUser(user);
  return { success: true, message: 'Login berhasil', user };
};

export const logout = () => {
  setCurrentUser(null);
};

export const updateProfile = (
  userId: string,
  updates: { name?: string; password?: string; photo?: string }
): { success: boolean; message: string } => {
  const users = getUsers();
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return { success: false, message: 'User tidak ditemukan' };
  }

  users[userIndex] = {
    ...users[userIndex],
    ...updates,
  };

  saveUsers(users);

  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    setCurrentUser(users[userIndex]);
  }

  return { success: true, message: 'Profil berhasil diperbarui' };
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};
