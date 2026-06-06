import { ParkingSlot, HourlyData, DailyRevenue, ParkingSession } from '../types';

const vehicleTypes: ('car' | 'motorcycle' | 'suv')[] = ['car', 'motorcycle', 'suv'];

const generateSlots = (): ParkingSlot[] => {
  const slots: ParkingSlot[] = [];
  const zones = ['A', 'B', 'C', 'D'];
  
  zones.forEach((zone, zoneIndex) => {
    for (let i = 1; i <= 6; i++) {
      const isOccupied = Math.random() > 0.4;
      slots.push({
        id: `${zone}${i}`,
        slotNumber: `${zone}${i.toString().padStart(2, '0')}`,
        floor: zoneIndex < 2 ? 1 : 2,
        zone,
        isOccupied,
        vehicleNumber: isOccupied ? generateVehicleNumber() : undefined,
        entryTime: isOccupied ? getRandomPastTime() : undefined,
        vehicleType: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)]
      });
    }
  });
  
  return slots;
};

const generateVehicleNumber = (): string => {
  const states = ['MH', 'DL', 'KA', 'TN', 'GJ', 'UP'];
  const state = states[Math.floor(Math.random() * states.length)];
  const numbers = Math.floor(Math.random() * 99).toString().padStart(2, '0');
  const letters = String.fromCharCode(65 + Math.floor(Math.random() * 26)) + 
                  String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const digits = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
  return `${state}${numbers}${letters}${digits}`;
};

const getRandomPastTime = (): Date => {
  const now = new Date();
  const hoursAgo = Math.floor(Math.random() * 8) + 1;
  return new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);
};

export const initialSlots = generateSlots();

export const generateHourlyData = (): HourlyData[] => {
  return Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, '0')}:00`,
    occupancy: Math.floor(Math.random() * 40) + 30 + Math.sin(i / 3) * 20,
    entries: Math.floor(Math.random() * 15) + 5,
    exits: Math.floor(Math.random() * 12) + 3
  }));
};

export const generateDailyRevenue = (): DailyRevenue[] => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(day => ({
    day,
    revenue: Math.floor(Math.random() * 5000) + 3000,
    vehicles: Math.floor(Math.random() * 100) + 50
  }));
};

export const generateSessions = (): ParkingSession[] => {
  return Array.from({ length: 15 }, (_, i) => ({
    id: `session-${i}`,
    slotId: initialSlots[i % initialSlots.length].id,
    vehicleNumber: generateVehicleNumber(),
    vehicleType: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
    entryTime: getRandomPastTime(),
    exitTime: Math.random() > 0.3 ? new Date() : undefined,
    fee: Math.random() > 0.3 ? Math.floor(Math.random() * 200) + 20 : undefined
  }));
};

export const parkingRates = {
  car: { hourly: 20, daily: 150 },
  suv: { hourly: 30, daily: 200 },
  motorcycle: { hourly: 10, daily: 80 }
};