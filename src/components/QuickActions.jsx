import React from 'react'
import { Link } from 'react-router-dom'
import { FileText, Palette, Briefcase, BarChart3 } from 'lucide-react'

export default function QuickActions() {
  const actions = [
    {
      title: 'Create Resume',
      description: 'Start with AI-powered builder',
      icon: FileText,
      to: '/resume',
      color: 'purple'
    },
    {
      title: 'Browse Templates',
      description: 'Professional designs',
      icon: Palette,
      to: '/templates',
      color: 'orange'
    },
    {
      title: 'Find Jobs',
      description: 'AI-matched opportunities',
      icon: Briefcase,
      to: '/jobs',
      color: 'accent'
    },
    {
      title: 'View Analytics',
      description: 'Track your progress',
      icon: BarChart3,
      to: '/analytics',
      color: 'yellow'
    }
  ]

  const colorClasses = {
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    accent: 'from-green-500 to-green-600',
    yellow: 'from-yellow-500 to-yellow-600'
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action, index) => (
        <Link
          key={action.title}
          to={action.to}
          className="group p-4 bg-surface rounded-lg border border-border hover:border-accent transition-all duration-200 shadow-card hover:shadow-lg animate-slide-up"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-start space-x-3">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClasses[action.color]} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-text-primary group-hover:text-accent transition-colors">
                {action.title}
              </h4>
              <p className="text-sm text-text-secondary mt-1">
                {action.description}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}