import { motion } from 'framer-motion';
import { Car, Bike, Truck } from 'lucide-react';
import { ParkingSlot as ParkingSlotType } from '../types';

interface Props {
  slot: ParkingSlotType;
  onClick: () => void;
}

export default function ParkingSlotCard({ slot, onClick }: Props) {
  const vehicleIcons = {
    car: Car,
    motorcycle: Bike,
    suv: Truck
  };

  const VehicleIcon = vehicleIcons[slot.vehicleType];

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative aspect-[4/3] rounded-xl border-2 transition-all duration-300 overflow-hidden group ${
        slot.isOccupied
          ? 'bg-gradient-to-br from-red-500/20 to-red-600/10 border-red-500/40 hover:border-red-400'
          : 'bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border-emerald-500/40 hover:border-emerald-400'
      }`}
    >
      {/* Glow effect */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
        slot.isOccupied
          ? 'bg-red-500/10'
          : 'bg-emerald-500/10'
      }`} />

      {/* Status indicator */}
      <div className={`absolute top-2 right-2 w-3 h-3 rounded-full ${
        slot.isOccupied
          ? 'bg-red-500 shadow-lg shadow-red-500/50 animate-pulse'
          : 'bg-emerald-500 shadow-lg shadow-emerald-500/50'
      }`} />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center p-2">
        <div className={`mb-1 ${
          slot.isOccupied ? 'text-red-400' : 'text-emerald-400'
        }`}>
          {slot.isOccupied ? (
            <VehicleIcon className="w-8 h-8" />
          ) : (
            <div className="w-8 h-8 border-2 border-dashed border-current rounded-lg" />
          )}
        </div>

        <span className="text-white font-bold text-lg">{slot.slotNumber}</span>

        {slot.isOccupied && (
          <span className="text-slate-400 text-xs mt-1 font-mono truncate max-w-full">
            {slot.vehicleNumber}
          </span>
        )}

        <span className={`text-xs mt-1 px-2 py-0.5 rounded-full ${
          slot.isOccupied
            ? 'bg-red-500/20 text-red-400'
            : 'bg-emerald-500/20 text-emerald-400'
        }`}>
          {slot.isOccupied ? 'Occupied' : 'Available'}
        </span>
      </div>

      {/* Zone badge */}
      <div className="absolute bottom-2 left-2 text-xs text-slate-500">
        Zone {slot.zone}
      </div>
    </motion.button>
  );
}