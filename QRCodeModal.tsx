import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Car, Bike, Truck, Clock, MapPin, QrCode } from 'lucide-react';
import { ParkingSlot } from '../types';
import { format } from 'date-fns';
import { useParking } from '../context/ParkingContext';

interface Props {
  slot: ParkingSlot;
  onClose: () => void;
}

export default function QRCodeModal({ slot, onClose }: Props) {
  const { exitVehicle } = useParking();

  const vehicleIcons = {
    car: Car,
    motorcycle: Bike,
    suv: Truck
  };

  const VehicleIcon = vehicleIcons[slot.vehicleType];

  const ticketData = JSON.stringify({
    slotId: slot.id,
    slotNumber: slot.slotNumber,
    zone: slot.zone,
    floor: slot.floor,
    vehicleNumber: slot.vehicleNumber,
    entryTime: slot.entryTime?.toISOString(),
    vehicleType: slot.vehicleType
  });

  const handleExit = () => {
    if (slot.isOccupied) {
      exitVehicle(slot.id);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 rounded-3xl p-6 max-w-sm w-full shadow-2xl"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-slate-700/50 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-4">
              <QrCode className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">Parking Ticket</h3>
            <p className="text-slate-400 text-sm mt-1">Scan for quick entry/exit</p>
          </div>

          {/* QR Code */}
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white rounded-2xl">
              <QRCodeSVG
                value={ticketData}
                size={180}
                level="H"
                includeMargin={false}
              />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Slot</span>
              </div>
              <span className={`font-bold ${slot.isOccupied ? 'text-red-400' : 'text-emerald-400'}`}>
                {slot.slotNumber}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-sm">Zone</span>
              </div>
              <span className="text-white font-medium">Zone {slot.zone} - Floor {slot.floor}</span>
            </div>

            {slot.isOccupied && slot.vehicleNumber && (
              <>
                <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                  <div className="flex items-center gap-2 text-slate-400">
                    <VehicleIcon className="w-4 h-4" />
                    <span className="text-sm">Vehicle</span>
                  </div>
                  <span className="text-white font-mono">{slot.vehicleNumber}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Entry Time</span>
                  </div>
                  <span className="text-white text-sm">
                    {slot.entryTime && format(slot.entryTime, 'hh:mm a')}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Actions */}
          {slot.isOccupied ? (
            <button
              onClick={handleExit}
              className="w-full py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-medium rounded-xl transition-all shadow-lg shadow-red-500/25"
            >
              Process Exit
            </button>
          ) : (
            <div className="text-center py-3 px-4 bg-emerald-500/20 border border-emerald-500/30 rounded-xl">
              <span className="text-emerald-400 font-medium">Slot Available</span>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}