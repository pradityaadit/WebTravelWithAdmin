import { User, Vehicle, Schedule, Booking } from "../types";

const KEYS = {
  USERS: "users",
  VEHICLES: "vehicles",
  SCHEDULES: "schedules",
  BOOKINGS: "bookings",
  CURRENT_USER: "currentUser",
};

export const initializeStorage = () => {
  if (!localStorage.getItem(KEYS.USERS)) {
    const defaultAdmin: User = {
      id: "admin-1",
      email: "admin@travel.com",
      name: "Administrator",
      password: "Admin123",
      role: "admin",
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(KEYS.USERS, JSON.stringify([defaultAdmin]));
  }

  if (!localStorage.getItem(KEYS.VEHICLES)) {
    localStorage.setItem(KEYS.VEHICLES, JSON.stringify([]));
  }

  if (!localStorage.getItem(KEYS.SCHEDULES)) {
    localStorage.setItem(KEYS.SCHEDULES, JSON.stringify([]));
  }

  if (!localStorage.getItem(KEYS.BOOKINGS)) {
    localStorage.setItem(KEYS.BOOKINGS, JSON.stringify([]));
  }
};

export const getUsers = (): User[] => {
  const data = localStorage.getItem(KEYS.USERS);
  return data ? JSON.parse(data) : [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
};

export const getVehicles = (): Vehicle[] => {
  const data = localStorage.getItem(KEYS.VEHICLES);
  return data ? JSON.parse(data) : [];
};

export const saveVehicles = (vehicles: Vehicle[]) => {
  localStorage.setItem(KEYS.VEHICLES, JSON.stringify(vehicles));
};

export const getSchedules = (): Schedule[] => {
  const data = localStorage.getItem(KEYS.SCHEDULES);
  return data ? JSON.parse(data) : [];
};

export const saveSchedules = (schedules: Schedule[]) => {
  localStorage.setItem(KEYS.SCHEDULES, JSON.stringify(schedules));
};

export const getBookings = (): Booking[] => {
  const data = localStorage.getItem(KEYS.BOOKINGS);
  return data ? JSON.parse(data) : [];
};

export const saveBookings = (bookings: Booking[]) => {
  localStorage.setItem(KEYS.BOOKINGS, JSON.stringify(bookings));
};

export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.CURRENT_USER);
  }
};

export const convertToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};
