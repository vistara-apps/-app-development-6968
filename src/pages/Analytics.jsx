import React from 'react'
import { TrendingUp, Eye, Send, Calendar, Target, Award } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Analytics() {
  const { state } = useApp()

  // Mock analytics data - in real app, this would come from analytics API
  const analyticsData = {
    resumeViews: {
      total: 245,
      thisWeek: 28,
      change: '+12%'
    },
    applicationsSent: {
      total: state.applications.length,
      thisWeek: 5,
      change: '+25%'
    },
    responseRate: {
      total: '24%',
      thisWeek: '30%',
      change: '+6%'
    },
    averageResponseTime: {
      total: '3.2 days',
      thisWeek: '2.8 days',
      change: '-12%'
    }
  }

  const weeklyData = [
    { day: 'Mon', views: 12, applications: 2 },
    { day: 'Tue', views: 19, applications: 1 },
    { day: 'Wed', views: 8, applications: 3 },
    { day: 'Thu', views: 25, applications: 0 },
    { day: 'Fri', views: 22, applications: 4 },
    { day: 'Sat', views: 15, applications: 1 },
    { day: 'Sun', views: 10, applications: 0 }
  ]

  const topPerformingResumes = [
    {
      id: '1',
      name: 'Frontend Developer Resume',
      views: 89,
      downloads: 12,
      applications: 8,
      responseRate: '35%'
    },
    {
      id: '2',
      name: 'Full Stack Developer Resume',
      views: 67,
      downloads: 9,
      applications: 6,
      responseRate: '28%'
    },
    {
      id: '3',
      name: 'UI Designer Resume',
      views: 45,
      downloads: 6,
      applications: 4,
      responseRate: '22%'
    }
  ]

  const applicationsByStatus = [
    { status: 'Applied', count: 12, color: 'bg-blue-500' },
    { status: 'Interviewing', count: 4, color: 'bg-yellow-500' },
    { status: 'Offer', count: 2, color: 'bg-green-500' },
    { status: 'Rejected', count: 3, color: 'bg-red-500' }
  ]

  const insights = [
    {
      title: 'Best Performance Day',
      value: 'Tuesday',
      description: 'Your resumes get 40% more views on Tuesdays',
      icon: Calendar,
      color: 'text-blue-400'
    },
    {
      title: 'Top Skill Match',
      value: 'React',
      description: 'Jobs requiring React have 25% higher response rates',
      icon: Target,
      color: 'text-green-400'
    },
    {
      title: 'Improvement Area',
      value: 'Keywords',
      description: 'Add more industry keywords to boost visibility',
      icon: Award,
      color: 'text-yellow-400'
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Analytics Dashboard</h1>
        <p className="mt-2 text-text-secondary">
          Track your job search performance and optimize your strategy
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface rounded-lg border border-border p-6 shadow-card animate-slide-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Resume Views</p>
              <p className="text-2xl font-bold text-text-primary mt-2">{analyticsData.resumeViews.total}</p>
              <p className="text-sm text-green-400 mt-1">{analyticsData.resumeViews.change} this week</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-border p-6 shadow-card animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Applications Sent</p>
              <p className="text-2xl font-bold text-text-primary mt-2">{analyticsData.applicationsSent.total}</p>
              <p className="text-sm text-green-400 mt-1">{analyticsData.applicationsSent.change} this week</p>
            </div>
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <Send className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-border p-6 shadow-card animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Response Rate</p>
              <p className="text-2xl font-bold text-text-primary mt-2">{analyticsData.responseRate.total}</p>
              <p className="text-sm text-green-400 mt-1">{analyticsData.responseRate.change} this week</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg border border-border p-6 shadow-card animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Avg Response Time</p>
              <p className="text-2xl font-bold text-text-primary mt-2">{analyticsData.averageResponseTime.total}</p>
              <p className="text-sm text-green-400 mt-1">{analyticsData.averageResponseTime.change} this week</p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Activity */}
        <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Weekly Activity</h3>
          <div className="space-y-4">
            {weeklyData.map((day, index) => (
              <div key={day.day} className="flex items-center justify-between">
                <span className="text-sm font-medium text-text-secondary w-12">{day.day}</span>
                <div className="flex-1 mx-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-card rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${(day.views / Math.max(...weeklyData.map(d => d.views))) * 100}%`,
                          animationDelay: `${index * 100}ms`
                        }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary w-8">{day.views}</span>
                  </div>
                </div>
                <span className="text-sm text-accent font-medium w-16 text-right">
                  {day.applications} apps
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Application Status */}
        <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Application Status</h3>
          <div className="space-y-4">
            {applicationsByStatus.map((item, index) => (
              <div key={item.status} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 ${item.color} rounded-full`} />
                  <span className="text-text-primary">{item.status}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-card rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      style={{ 
                        width: `${(item.count / Math.max(...applicationsByStatus.map(s => s.count))) * 100}%`,
                        animationDelay: `${index * 100}ms`
                      }}
                    />
                  </div>
                  <span className="text-text-primary font-medium w-8 text-right">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights and Top Performing Resumes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Insights */}
        <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text-primary mb-6">AI Insights</h3>
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div 
                key={insight.title} 
                className="flex items-start space-x-3 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-8 h-8 bg-card rounded-lg flex items-center justify-center flex-shrink-0">
                  <insight.icon className={`w-4 h-4 ${insight.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary">{insight.title}</p>
                  <p className="text-lg font-bold text-text-primary">{insight.value}</p>
                  <p className="text-xs text-text-secondary mt-1">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Resumes */}
        <div className="lg:col-span-2 bg-surface rounded-lg border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Top Performing Resumes</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-sm font-medium text-text-secondary pb-3">Resume</th>
                  <th className="text-right text-sm font-medium text-text-secondary pb-3">Views</th>
                  <th className="text-right text-sm font-medium text-text-secondary pb-3">Downloads</th>
                  <th className="text-right text-sm font-medium text-text-secondary pb-3">Applications</th>
                  <th className="text-right text-sm font-medium text-text-secondary pb-3">Response Rate</th>
                </tr>
              </thead>
              <tbody>
                {topPerformingResumes.map((resume, index) => (
                  <tr 
                    key={resume.id} 
                    className="border-b border-border/50 animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <td className="py-3">
                      <span className="font-medium text-text-primary">{resume.name}</span>
                    </td>
                    <td className="py-3 text-right text-text-primary">{resume.views}</td>
                    <td className="py-3 text-right text-text-primary">{resume.downloads}</td>
                    <td className="py-3 text-right text-text-primary">{resume.applications}</td>
                    <td className="py-3 text-right">
                      <span className="text-accent font-medium">{resume.responseRate}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}