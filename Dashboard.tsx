import { motion } from 'framer-motion';
import { Car, CheckCircle, XCircle, TrendingUp, Clock, DollarSign, Users } from 'lucide-react';
import { useParking } from '../context/ParkingContext';
import StatsCard from '../components/StatsCard';
import ParkingLayout from '../components/ParkingLayout';
import { OccupancyChart, VehicleTypeChart } from '../components/Charts';

export default function Dashboard() {
  const { stats, sessions } = useParking();

  const recentSessions = sessions.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Parking Dashboard</h1>
          <p className="text-slate-400">Monitor real-time parking status and manage slots</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard
            title="Total Slots"
            value={stats.totalSlots}
            subtitle="Across 4 zones"
            icon={Car}
            color="cyan"
          />
          <StatsCard
            title="Available"
            value={stats.availableSlots}
            subtitle="Ready for parking"
            icon={CheckCircle}
            color="emerald"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Occupied"
            value={stats.occupiedSlots}
            subtitle="Currently in use"
            icon={XCircle}
            color="red"
          />
          <StatsCard
            title="Occupancy Rate"
            value={`${stats.occupancyRate.toFixed(1)}%`}
            subtitle="Current utilization"
            icon={TrendingUp}
            color="amber"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Parking Layout - Takes 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 bg-slate-800/30 border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Parking Layout</h2>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4" />
                <span>Live Updates</span>
              </div>
            </div>
            <ParkingLayout />
          </motion.div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/30 border border-white/10 rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Today's Summary</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-500/20 rounded-lg">
                      <Users className="w-4 h-4 text-emerald-400" />
                    </div>
                    <span className="text-slate-400 text-sm">Total Vehicles</span>
                  </div>
                  <span className="text-white font-bold">{sessions.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/20 rounded-lg">
                      <DollarSign className="w-4 h-4 text-cyan-400" />
                    </div>
                    <span className="text-slate-400 text-sm">Revenue Today</span>
                  </div>
                  <span className="text-white font-bold">
                    ${sessions.reduce((sum, s) => sum + (s.fee || 0), 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/30 border border-white/10 rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentSessions.map((session, index) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between p-3 bg-slate-700/20 rounded-xl"
                  >
                    <div>
                      <p className="text-white text-sm font-medium">{session.vehicleNumber}</p>
                      <p className="text-slate-500 text-xs">Slot {session.slotId}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs ${
                      session.exitTime
                        ? 'bg-slate-600/50 text-slate-400'
                        : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {session.exitTime ? 'Exited' : 'Parked'}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          <OccupancyChart />
          <VehicleTypeChart />
        </div>
      </div>
    </div>
  );
}