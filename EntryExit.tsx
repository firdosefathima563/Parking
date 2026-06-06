import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Bike, Truck, Plus, LogOut, QrCode, Clock, MapPin, AlertCircle, CheckCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useParking } from '../context/ParkingContext';
import { format } from 'date-fns';

export default function EntryExit() {
  const { slots, parkVehicle, exitVehicle, stats } = useParking();
  const [activeTab, setActiveTab] = useState<'entry' | 'exit'>('entry');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState<'car' | 'motorcycle' | 'suv'>('car');
  const [exitSlotId, setExitSlotId] = useState('');
  const [ticketData, setTicketData] = useState<{
    slot: ReturnType<typeof parkVehicle>;
    vehicleNumber: string;
    vehicleType: 'car' | 'motorcycle' | 'suv';
  } | null>(null);

  const vehicleTypes = [
    { id: 'car', label: 'Car', icon: Car, rate: '$20/hr' },
    { id: 'motorcycle', label: 'Motorcycle', icon: Bike, rate: '$10/hr' },
    { id: 'suv', label: 'SUV', icon: Truck, rate: '$30/hr' }
  ] as const;

  const occupiedSlots = slots.filter(s => s.isOccupied);

  const handleEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleNumber.trim()) return;

    const slot = parkVehicle(vehicleNumber.toUpperCase(), vehicleType);
    if (slot) {
      setTicketData({ slot, vehicleNumber: vehicleNumber.toUpperCase(), vehicleType });
      setVehicleNumber('');
    }
  };

  const handleExit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exitSlotId) return;

    const result = exitVehicle(exitSlotId);
    if (result) {
      setExitSlotId('');
    }
  };

  const closeTicket = () => setTicketData(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Vehicle Entry & Exit</h1>
          <p className="text-slate-400">Manage vehicle parking and generate digital tickets</p>
        </motion.div>

        {/* Parking Full Alert */}
        {stats.occupancyRate >= 90 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-400" />
            <span className="text-red-400 font-medium">Parking is almost full! Only {stats.availableSlots} slots remaining.</span>
          </motion.div>
        )}

        {/* Tab Switcher */}
        <div className="flex gap-2 p-1 bg-slate-800/50 rounded-xl mb-8">
          <button
            onClick={() => setActiveTab('entry')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'entry'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Plus className="w-5 h-5" />
            Vehicle Entry
          </button>
          <button
            onClick={() => setActiveTab('exit')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'exit'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LogOut className="w-5 h-5" />
            Vehicle Exit
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'entry' ? (
            <motion.div
              key="entry"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-slate-800/30 border border-white/10 rounded-2xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-6">Register New Vehicle</h2>

              <form onSubmit={handleEntry} className="space-y-6">
                {/* Vehicle Number */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                    placeholder="e.g., MH12AB1234"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors font-mono text-lg"
                  />
                </div>

                {/* Vehicle Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Vehicle Type
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {vehicleTypes.map(type => {
                      const Icon = type.icon;
                      const isSelected = vehicleType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setVehicleType(type.id)}
                          className={`p-4 rounded-xl border transition-all ${
                            isSelected
                              ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
                              : 'bg-slate-700/30 border-white/10 text-slate-400 hover:border-white/20'
                          }`}
                        >
                          <Icon className="w-8 h-8 mx-auto mb-2" />
                          <p className="font-medium">{type.label}</p>
                          <p className="text-xs mt-1 opacity-70">{type.rate}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!vehicleNumber.trim() || stats.availableSlots === 0}
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:from-slate-600 disabled:to-slate-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/25 disabled:shadow-none disabled:cursor-not-allowed"
                >
                  {stats.availableSlots === 0 ? 'Parking Full' : 'Park Vehicle & Generate Ticket'}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="exit"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-slate-800/30 border border-white/10 rounded-2xl p-6"
            >
              <h2 className="text-xl font-semibold text-white mb-6">Process Vehicle Exit</h2>

              <form onSubmit={handleExit} className="space-y-6">
                {/* Select Slot */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    Select Occupied Slot
                  </label>
                  <select
                    value={exitSlotId}
                    onChange={(e) => setExitSlotId(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                  >
                    <option value="">Select a slot...</option>
                    {occupiedSlots.map(slot => (
                      <option key={slot.id} value={slot.id}>
                        {slot.slotNumber} - {slot.vehicleNumber} ({slot.vehicleType})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selected Slot Details */}
                {exitSlotId && (() => {
                  const slot = slots.find(s => s.id === exitSlotId);
                  if (!slot) return null;
                  
                  const duration = slot.entryTime 
                    ? Math.ceil((Date.now() - slot.entryTime.getTime()) / (1000 * 60 * 60))
                    : 0;
                  
                  return (
                    <div className="p-4 bg-slate-700/30 rounded-xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Vehicle Number</span>
                        <span className="text-white font-mono">{slot.vehicleNumber}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Entry Time</span>
                        <span className="text-white">
                          {slot.entryTime && format(slot.entryTime, 'hh:mm a')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Duration</span>
                        <span className="text-white">{duration} hour(s)</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-white/10">
                        <span className="text-slate-400">Estimated Fee</span>
                        <span className="text-cyan-400 font-bold text-lg">
                          ${duration * 20}
                        </span>
                      </div>
                    </div>
                  );
                })()}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!exitSlotId}
                  className="w-full py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 disabled:from-slate-600 disabled:to-slate-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-500/25 disabled:shadow-none disabled:cursor-not-allowed"
                >
                  Process Exit
                </button>
              </form>

              {/* Quick Slot Buttons */}
              <div className="mt-6">
                <p className="text-sm text-slate-400 mb-3">Quick Select:</p>
                <div className="flex flex-wrap gap-2">
                  {occupiedSlots.slice(0, 8).map(slot => (
                    <button
                      key={slot.id}
                      onClick={() => setExitSlotId(slot.id)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        exitSlotId === slot.id
                          ? 'bg-red-500/20 border border-red-500/40 text-red-400'
                          : 'bg-slate-700/50 border border-white/10 text-slate-400 hover:border-white/20'
                      }`}
                    >
                      {slot.slotNumber}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* QR Code Ticket Modal */}
        <AnimatePresence>
          {ticketData && ticketData.slot && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeTicket}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 rounded-3xl p-6 max-w-sm w-full shadow-2xl"
              >
                {/* Success Badge */}
                <div className="flex items-center justify-center gap-2 mb-6">
                  <div className="p-2 bg-emerald-500/20 rounded-full">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                  </div>
                  <span className="text-emerald-400 font-medium">Vehicle Parked Successfully</span>
                </div>

                {/* QR Code */}
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-white rounded-2xl">
                    <QRCodeSVG
                      value={JSON.stringify({
                        slotId: ticketData.slot.id,
                        slotNumber: ticketData.slot.slotNumber,
                        vehicleNumber: ticketData.vehicleNumber,
                        entryTime: new Date().toISOString()
                      })}
                      size={180}
                      level="H"
                    />
                  </div>
                </div>

                {/* Ticket Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Slot</span>
                    </div>
                    <span className="text-white font-bold text-lg">{ticketData.slot.slotNumber}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Entry Time</span>
                    </div>
                    <span className="text-white">{format(new Date(), 'hh:mm a')}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                    <span className="text-slate-400 text-sm">Vehicle</span>
                    <span className="text-white font-mono">{ticketData.vehicleNumber}</span>
                  </div>
                </div>

                <button
                  onClick={closeTicket}
                  className="w-full py-3 bg-slate-700/50 hover:bg-slate-700 text-white font-medium rounded-xl transition-colors"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}