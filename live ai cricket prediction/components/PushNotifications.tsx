'use client'

import { useState, useEffect } from 'react'
import GlassCard from './GlassCard'
import ToggleSwitch from './ToggleSwitch'

interface Notification {
  id: string
  type: 'match-start' | 'wicket' | 'prediction' | 'milestone'
  title: string
  message: string
  timestamp: Date
  read: boolean
}

interface PushNotificationsProps {
  enabled?: boolean
  onToggle?: (enabled: boolean) => void
}

export default function PushNotifications({ enabled: enabledProp, onToggle }: PushNotificationsProps) {
  const [enabled, setEnabled] = useState(enabledProp ?? false)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [permission, setPermission] = useState<NotificationPermission>('default')

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  useEffect(() => {
    if (enabledProp !== undefined) {
      setEnabled(enabledProp)
    }
  }, [enabledProp])

  const requestPermission = async () => {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission()
      setPermission(perm)
      if (perm === 'granted') {
        setEnabled(true)
        onToggle?.(true)
      }
    }
  }

  const handleToggle = (checked: boolean) => {
    if (checked && permission !== 'granted') {
      requestPermission()
    } else {
      setEnabled(checked)
      onToggle?.(checked)
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'match-start': return '🏏'
      case 'wicket': return '🎯'
      case 'prediction': return '🤖'
      case 'milestone': return '⭐'
      default: return '🔔'
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'match-start': return 'border-neon-green/30 bg-neon-green/10'
      case 'wicket': return 'border-neon-red/30 bg-neon-red/10'
      case 'prediction': return 'border-neon-blue/30 bg-neon-blue/10'
      case 'milestone': return 'border-neon-purple/30 bg-neon-purple/10'
      default: return 'border-neon-blue/20'
    }
  }

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Push Notifications
        </h3>
        <ToggleSwitch
          checked={enabled}
          onChange={handleToggle}
        />
      </div>

      {permission === 'default' && (
        <div className="mb-4 p-3 glass-strong rounded-lg border border-neon-blue/30">
          <p className="text-sm font-body text-gray-300 mb-2">
            Enable notifications to get alerts for match events
          </p>
          <button
            onClick={requestPermission}
            className="w-full bg-gradient-primary text-white font-heading font-extrabold py-2 rounded-lg hover:scale-105 transition-all duration-300 shadow-neon-blue"
          >
            Enable Notifications
          </button>
        </div>
      )}

      {permission === 'denied' && (
        <div className="mb-4 p-3 glass-strong rounded-lg border border-neon-red/30">
          <p className="text-sm font-body text-gray-300">
            Notifications are blocked. Please enable them in your browser settings.
          </p>
        </div>
      )}

      {enabled && permission === 'granted' && (
        <div className="space-y-3">
          <div className="text-sm font-body text-gray-400 mb-2">Notification Types:</div>
          <div className="space-y-2">
            {[
              { type: 'match-start', label: 'Match Start Alerts' },
              { type: 'wicket', label: 'Wicket Alerts' },
              { type: 'prediction', label: 'Prediction Updates' },
              { type: 'milestone', label: 'Match Milestones' },
            ].map((item) => (
              <div
                key={item.type}
                className={`flex items-center gap-3 p-3 glass-strong rounded-lg border ${getNotificationColor(item.type)}`}
              >
                <span className="text-2xl">{getNotificationIcon(item.type)}</span>
                <span className="font-body text-white flex-1">{item.label}</span>
                <span className="text-xs font-mono text-neon-green">ON</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Notifications */}
      {notifications.length > 0 && (
        <div className="mt-6">
          <div className="text-sm font-body text-gray-400 mb-3">Recent Notifications</div>
          <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-hide">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-3 glass-strong rounded-lg border ${getNotificationColor(notif.type)} ${
                  !notif.read ? 'border-neon-blue/50' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl">{getNotificationIcon(notif.type)}</span>
                  <div className="flex-1">
                    <div className="font-body font-semibold text-white text-sm mb-1">
                      {notif.title}
                    </div>
                    <div className="font-body text-gray-400 text-xs">
                      {notif.message}
                    </div>
                    <div className="font-body text-gray-500 text-xs mt-1">
                      {notif.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </GlassCard>
  )
}

