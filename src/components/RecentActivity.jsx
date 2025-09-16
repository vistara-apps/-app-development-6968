import React from 'react'

export default function RecentActivity({ activities }) {
  return (
    <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
      <h3 className="text-lg font-semibold text-text-primary mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div 
            key={activity.id} 
            className="flex items-start space-x-4 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="w-10 h-10 bg-card rounded-full flex items-center justify-center flex-shrink-0">
              <activity.icon className="w-5 h-5 text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary">{activity.title}</p>
              <p className="text-sm text-text-secondary">{activity.description}</p>
              <p className="text-xs text-text-secondary mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}