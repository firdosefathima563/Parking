import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { ParkingSlot, ParkingStats, ParkingSession } from '../types';
import { initialSlots, generateSessions, parkingRates } from '../data/mockData';

interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
}

interface ParkingContextType {
  slots: ParkingSlot[];
  stats: ParkingStats;
  sessions: ParkingSession[];
  notifications: Notification[];
  addNotification: (type: Notification['type'], message: string) => void;
  removeNotification: (id: string) => void;
  parkVehicle: (vehicleNumber: string, vehicleType: 'car' | 'motorcycle' | 'suv') => ParkingSlot | null;
  exitVehicle: (slotId: string) => { session: ParkingSession; fee: number } | null;
  searchSlots: (query: string) => ParkingSlot[];
  filterSlots: (filters: { zone?: string; floor?: number; status?: 'available' | 'occupied' }) => ParkingSlot[];
}

const ParkingContext = createContext<ParkingContextType | undefined>(undefined);

export function ParkingProvider({ children }: { children: ReactNode }) {
  const [slots, setSlots] = useState<ParkingSlot[]>(initialSlots);
  const [sessions, setSessions] = useState<ParkingSession[]>(generateSessions());
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const stats: ParkingStats = {
    totalSlots: slots.length,
    occupiedSlots: slots.filter(s => s.isOccupied).length,
    availableSlots: slots.filter(s => !s.isOccupied).length,
    occupancyRate: (slots.filter(s => s.isOccupied).length / slots.length) * 100
  };

  const addNotification = useCallback((type: Notification['type'], message: string) => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, type, message }]);
    setTimeout(() => removeNotification(id), 5000);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const parkVehicle = useCallback((vehicleNumber: string, vehicleType: 'car' | 'motorcycle' | 'suv'): ParkingSlot | null => {
    const availableSlot = slots.find(s => !s.isOccupied);
    
    if (!availableSlot) {
      addNotification('error', 'Parking is full! No slots available.');
      return null;
    }

    const updatedSlot: ParkingSlot = {
      ...availableSlot,
      isOccupied: true,
      vehicleNumber,
      entryTime: new Date(),
      vehicleType
    };

    setSlots(prev => prev.map(s => s.id === availableSlot.id ? updatedSlot : s));
    
    const newSession: ParkingSession = {
      id: `session-${Date.now()}`,
      slotId: availableSlot.id,
      vehicleNumber,
      vehicleType,
      entryTime: new Date()
    };
    
    setSessions(prev => [newSession, ...prev]);
    addNotification('success', `Vehicle ${vehicleNumber} parked at slot ${availableSlot.slotNumber}`);
    
    return updatedSlot;
  }, [slots, addNotification]);

  const exitVehicle = useCallback((slotId: string): { session: ParkingSession; fee: number } | null => {
    const slot = slots.find(s => s.id === slotId);
    
    if (!slot || !slot.isOccupied || !slot.vehicleNumber || !slot.entryTime) {
      addNotification('error', 'Invalid slot or vehicle not found');
      return null;
    }

    const exitTime = new Date();
    const durationHours = Math.ceil((exitTime.getTime() - slot.entryTime.getTime()) / (1000 * 60 * 60));
    const rate = parkingRates[slot.vehicleType];
    const fee = Math.min(durationHours * rate.hourly, rate.daily);

    setSlots(prev => prev.map(s => s.id === slotId ? {
      ...s,
      isOccupied: false,
      vehicleNumber: undefined,
      entryTime: undefined
    } : s));

    const session = sessions.find(s => s.slotId === slotId && !s.exitTime);
    if (session) {
      const updatedSession = { ...session, exitTime, fee };
      setSessions(prev => prev.map(s => s.id === session.id ? updatedSession : s));
    }

    addNotification('success', `Vehicle ${slot.vehicleNumber} exited. Fee: $${fee}`);
    return { session: session!, fee };
  }, [slots, sessions, addNotification]);

  const searchSlots = useCallback((query: string): ParkingSlot[] => {
    const lowerQuery = query.toLowerCase();
    return slots.filter(s => 
      s.slotNumber.toLowerCase().includes(lowerQuery) ||
      s.zone.toLowerCase().includes(lowerQuery) ||
      (s.vehicleNumber && s.vehicleNumber.toLowerCase().includes(lowerQuery))
    );
  }, [slots]);

  const filterSlots = useCallback((filters: { zone?: string; floor?: number; status?: 'available' | 'occupied' }): ParkingSlot[] => {
    return slots.filter(s => {
      if (filters.zone && s.zone !== filters.zone) return false;
      if (filters.floor && s.floor !== filters.floor) return false;
      if (filters.status === 'available' && s.isOccupied) return false;
      if (filters.status === 'occupied' && !s.isOccupied) return false;
      return true;
    });
  }, [slots]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const availableSlots = slots.filter(s => !s.isOccupied);
        if (availableSlots.length > 0 && stats.occupancyRate < 90) {
          const randomSlot = availableSlots[Math.floor(Math.random() * availableSlots.length)];
          parkVehicle(
            `MH${Math.floor(Math.random() * 99).toString().padStart(2, '0')}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
            ['car', 'motorcycle', 'suv'][Math.floor(Math.random() * 3)] as 'car' | 'motorcycle' | 'suv'
          );
        }
      }
      if (Math.random() > 0.8) {
        const occupiedSlots = slots.filter(s => s.isOccupied);
        if (occupiedSlots.length > 0) {
          const randomSlot = occupiedSlots[Math.floor(Math.random() * occupiedSlots.length)];
          exitVehicle(randomSlot.id);
        }
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [slots, stats.occupancyRate, parkVehicle, exitVehicle]);

  // Check for parking full alert
  useEffect(() => {
    if (stats.occupancyRate >= 95) {
      addNotification('warning', 'Parking is almost full! Only a few slots remaining.');
    }
  }, [stats.occupancyRate, addNotification]);

  return (
    <ParkingContext.Provider value={{
      slots,
      stats,
      sessions,
      notifications,
      addNotification,
      removeNotification,
      parkVehicle,
      exitVehicle,
      searchSlots,
      filterSlots
    }}>
      {children}
    </ParkingContext.Provider>
  );
}

export function useParking() {
  const context = useContext(ParkingContext);
  if (!context) throw new Error('useParking must be used within ParkingProvider');
  return context;
}