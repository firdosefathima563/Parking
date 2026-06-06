export interface ParkingSlot {
  id: string;
  slotNumber: string;
  floor: number;
  zone: string;
  isOccupied: boolean;
  vehicleNumber?: string;
  entryTime?: Date;
  vehicleType: 'car' | 'motorcycle' | 'suv';
}

export interface ParkingStats {
  totalSlots: number;
  occupiedSlots: number;
  availableSlots: number;
  occupancyRate: number;
}

export interface ParkingSession {
  id: string;
  slotId: string;
  vehicleNumber: string;
  vehicleType: 'car' | 'motorcycle' | 'suv';
  entryTime: Date;
  exitTime?: Date;
  fee?: number;
}

export interface HourlyData {
  hour: string;
  occupancy: number;
  entries: number;
  exits: number;
}

export interface DailyRevenue {
  day: string;
  revenue: number;
  vehicles: number;
}