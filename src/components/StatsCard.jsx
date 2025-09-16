import React from 'react'

export default function StatsCard({ title, value, change, icon: Icon, color, delay = 0 }) {
  const colorClasses = {
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    accent: 'from-green-500 to-green-600',
    yellow: 'from-yellow-500 to-yellow-600'
  }

  return (
    <div 
      className="bg-surface rounded-lg border border-border p-6 shadow-card animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-text-primary mt-2">{value}</p>
          <p className="text-xs text-text-secondary mt-1">{change}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )
}