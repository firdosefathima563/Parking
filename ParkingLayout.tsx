import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, X } from 'lucide-react';
import { useParking } from '../context/ParkingContext';
import ParkingSlotCard from './ParkingSlot';
import QRCodeModal from './QRCodeModal';
import { ParkingSlot } from '../types';

export default function ParkingLayout() {
  const { slots, searchSlots, filterSlots } = useParking();
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    zone: '',
    floor: 0,
    status: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredSlots = searchQuery
    ? searchSlots(searchQuery)
    : filters.zone || filters.floor || filters.status
    ? filterSlots({
        zone: filters.zone || undefined,
        floor: filters.floor || undefined,
        status: filters.status as 'available' | 'occupied' | undefined
      })
    : slots;

  const zones = ['A', 'B', 'C', 'D'];
  const floors = [1, 2];

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by slot, zone, or vehicle number..."
            className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${
            showFilters || filters.zone || filters.floor || filters.status
              ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
              : 'bg-slate-800/50 border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          <Filter className="w-5 h-5" />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      {/* Filter Options */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="flex flex-wrap gap-4 p-4 bg-slate-800/30 border border-white/10 rounded-xl"
        >
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Zone</label>
            <div className="flex gap-2">
              <button
                onClick={() => setFilters(f => ({ ...f, zone: f.zone === '' ? '' : f.zone }))}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  filters.zone === ''
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                    : 'bg-slate-700/50 text-slate-400 border border-white/10'
                }`}
              >
                All
              </button>
              {zones.map(zone => (
                <button
                  key={zone}
                  onClick={() => setFilters(f => ({ ...f, zone: f.zone === zone ? '' : zone }))}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    filters.zone === zone
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                      : 'bg-slate-700/50 text-slate-400 border border-white/10'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400">Floor</label>
            <div className="flex gap-2">
              <button
                onClick={() => setFilters(f => ({ ...f, floor: 0 }))}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  filters.floor === 0
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                    : 'bg-slate-700/50 text-slate-400 border border-white/10'
                }`}
              >
                All
              </button>
              {floors.map(floor => (
                <button
                  key={floor}
                  onClick={() => setFilters(f => ({ ...f, floor: f.floor === floor ? 0 : floor }))}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    filters.floor === floor
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                      : 'bg-slate-700/50 text-slate-400 border border-white/10'
                  }`}
                >
                  Floor {floor}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400">Status</label>
            <div className="flex gap-2">
              <button
                onClick={() => setFilters(f => ({ ...f, status: '' }))}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  filters.status === ''
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                    : 'bg-slate-700/50 text-slate-400 border border-white/10'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilters(f => ({ ...f, status: f.status === 'available' ? '' : 'available' }))}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  filters.status === 'available'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-slate-700/50 text-slate-400 border border-white/10'
                }`}
              >
                Available
              </button>
              <button
                onClick={() => setFilters(f => ({ ...f, status: f.status === 'occupied' ? '' : 'occupied' }))}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  filters.status === 'occupied'
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : 'bg-slate-700/50 text-slate-400 border border-white/10'
                }`}
              >
                Occupied
              </button>
            </div>
          </div>

          <button
            onClick={() => setFilters({ zone: '', floor: 0, status: '' })}
            className="ml-auto text-sm text-slate-400 hover:text-white transition-colors"
          >
            Clear all
          </button>
        </motion.div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-emerald-500" />
          <span className="text-slate-400">Available ({slots.filter(s => !s.isOccupied).length})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-red-500" />
          <span className="text-slate-400">Occupied ({slots.filter(s => s.isOccupied).length})</span>
        </div>
      </div>

      {/* Parking Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-8 gap-3">
        {filteredSlots.map((slot, index) => (
          <motion.div
            key={slot.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.02 }}
          >
            <ParkingSlotCard
              slot={slot}
              onClick={() => setSelectedSlot(slot)}
            />
          </motion.div>
        ))}
      </div>

      {filteredSlots.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400">No parking slots found matching your criteria.</p>
        </div>
      )}

      {/* QR Code Modal */}
      {selectedSlot && (
        <QRCodeModal
          slot={selectedSlot}
          onClose={() => setSelectedSlot(null)}
        />
      )}
    </div>
  );
}