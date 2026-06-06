import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { useParking } from '../context/ParkingContext';

export default function Notifications() {
  const { notifications, removeNotification } = useParking();

  const icons = {
    success: CheckCircle,
    warning: AlertTriangle,
    error: XCircle,
    info: Info
  };

  const colors = {
    success: 'from-emerald-500/20 to-emerald-600/20 border-emerald-500/30 text-emerald-400',
    warning: 'from-amber-500/20 to-amber-600/20 border-amber-500/30 text-amber-400',
    error: 'from-red-500/20 to-red-600/20 border-red-500/30 text-red-400',
    info: 'from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-400'
  };

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm">
      <AnimatePresence>
        {notifications.map(notification => {
          const Icon = icons[notification.type];
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.8 }}
              className={`flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r ${colors[notification.type]} border backdrop-blur-xl shadow-lg`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium flex-1">{notification.message}</p>
              <button
                onClick={() => removeNotification(notification.id)}
                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}