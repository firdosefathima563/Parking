import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Users, Clock, Calendar, Download, Filter, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { useParking } from '../context/ParkingContext';
import StatsCard from '../components/StatsCard';
import { OccupancyChart, RevenueChart, EntryExitChart, VehicleTypeChart } from '../components/Charts';
import { format } from 'date-fns';

export default function AdminDashboard() {
  const { slots, sessions, stats } = useParking();

  const totalRevenue = sessions.reduce((sum, s) => sum + (s.fee || 0), 0);
  const avgOccupancy = stats.occupancyRate;
  const peakHours = ['10:00', '14:00', '18:00'];
  const totalVehiclesToday = sessions.length;

  const recentTransactions = sessions
    .filter(s => s.exitTime && s.fee)
    .slice(0, 8)
    .map(s => ({
      id: s.id,
      vehicle: s.vehicleNumber,
      slot: s.slotId,
      fee: s.fee!,
      time: s.exitTime!
    }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-slate-400">Comprehensive analytics and parking management reports</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-white/10 rounded-xl text-slate-400 hover:text-white hover:border-white/20 transition-all">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Today</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/25">
              <Download className="w-4 h-4" />
              <span className="text-sm">Export Report</span>
            </button>
          </motion.div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard
            title="Total Revenue"
            value={`$${totalRevenue.toFixed(2)}`}
            subtitle="Today's earnings"
            icon={DollarSign}
            color="emerald"
            trend={{ value: 15, isPositive: true }}
          />
          <StatsCard
            title="Total Vehicles"
            value={totalVehiclesToday}
            subtitle="Processed today"
            icon={Users}
            color="cyan"
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Avg Occupancy"
            value={`${avgOccupancy.toFixed(1)}%`}
            subtitle="Current rate"
            icon={TrendingUp}
            color="amber"
          />
          <StatsCard
            title="Avg Duration"
            value="2.5h"
            subtitle="Parking time"
            icon={Clock}
            color="purple"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <OccupancyChart />
          <RevenueChart />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <EntryExitChart />
          <VehicleTypeChart />

          {/* Peak Hours Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-800/50 border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Peak Hours</h3>
            <div className="space-y-4">
              {[
                { time: '10:00 AM', occupancy: 85, vehicles: 12 },
                { time: '02:00 PM', occupancy: 92, vehicles: 18 },
                { time: '06:00 PM', occupancy: 95, vehicles: 22 }
              ].map((peak, i) => (
                <div key={i} className="p-3 bg-slate-700/30 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{peak.time}</span>
                    <span className="text-cyan-400 text-sm">{peak.occupancy}%</span>
                  </div>
                  <div className="w-full bg-slate-600/50 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${peak.occupancy}%` }}
                    />
                  </div>
                  <p className="text-slate-500 text-xs mt-1">{peak.vehicles} vehicles</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Transactions & Zone Stats */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-slate-800/50 border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
              <button className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">
                View All
              </button>
            </div>
            <div className="space-y-3">
              {recentTransactions.length > 0 ? recentTransactions.map((tx, i) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 bg-slate-700/20 rounded-xl hover:bg-slate-700/30 transition-colors"
                >
                  <div className="flex items-center gap-3">\n                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                      <ArrowUpRight className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{tx.vehicle}</p>
                      <p className="text-slate-500 text-xs">Slot {tx.slot}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-400 font-bold">+${tx.fee}</p>
                    <p className="text-slate-500 text-xs">
                      {format(tx.time, 'hh:mm a')}
                    </p>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-slate-400">
                  No transactions yet
                </div>
              )}
            </div>
          </motion.div>

          {/* Zone Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-slate-800/50 border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-6">Zone Statistics</h3>
            <div className="space-y-4">
              {['A', 'B', 'C', 'D'].map(zone => {
                const zoneSlots = slots.filter(s => s.zone === zone);
                const occupied = zoneSlots.filter(s => s.isOccupied).length;
                const total = zoneSlots.length;
                const rate = (occupied / total) * 100;

                return (
                  <div key={zone} className="p-4 bg-slate-700/20 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">\n                        <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                          <span className="text-cyan-400 font-bold">{zone}</span>
                        </div>
                        <div>
                          <p className="text-white font-medium">Zone {zone}</p>
                          <p className="text-slate-500 text-xs">{occupied}/{total} occupied</p>
                        </div>
                      </div>
                      <span className={`font-bold ${
                        rate > 80 ? 'text-red-400' : rate > 50 ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                        {rate.toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-600/50 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          rate > 80 ? 'bg-red-500' : rate > 50 ? 'bg-amber-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* System Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6 bg-slate-800/50 border border-white/10 rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-semibold text-white">System Status</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'API Status', status: 'Operational', color: 'emerald' },
              { label: 'Database', status: 'Connected', color: 'emerald' },
              { label: 'IoT Sensors', status: 'Active', color: 'cyan' },
              { label: 'Payment Gateway', status: 'Online', color: 'emerald' }
            ].map((item, i) => (
              <div key={i} className="p-3 bg-slate-700/30 rounded-xl">
                <p className="text-slate-400 text-sm mb-1">{item.label}</p>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    item.color === 'emerald' ? 'bg-emerald-500' : 'bg-cyan-500'
                  } animate-pulse`} />
                  <span className="text-white font-medium">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}