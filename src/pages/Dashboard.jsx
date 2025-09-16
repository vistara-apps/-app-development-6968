import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  FileText, 
  Briefcase, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import StatsCard from '../components/StatsCard'
import RecentActivity from '../components/RecentActivity'
import QuickActions from '../components/QuickActions'

export default function Dashboard() {
  const { state } = useApp()

  const stats = [
    {
      title: 'Active Resumes',
      value: state.resumes.length.toString(),
      change: '+2 this month',
      icon: FileText,
      color: 'purple'
    },
    {
      title: 'Applications Sent',
      value: state.applications.length.toString(),
      change: '+5 this week',
      icon: Briefcase,
      color: 'orange'
    },
    {
      title: 'Interview Rate',
      value: '24%',
      change: '+12% vs last month',
      icon: TrendingUp,
      color: 'accent'
    },
    {
      title: 'Response Time',
      value: '3.2 days',
      change: 'Average response',
      icon: Clock,
      color: 'yellow'
    }
  ]

  const recentActivities = [
    {
      id: '1',
      type: 'resume_created',
      title: 'Created new resume',
      description: 'Frontend Developer Resume',
      time: '2 hours ago',
      icon: FileText
    },
    {
      id: '2',
      type: 'application_sent',
      title: 'Applied to TechCorp',
      description: 'Senior Frontend Developer position',
      time: '1 day ago',
      icon: Briefcase
    },
    {
      id: '3',
      type: 'interview_scheduled',
      title: 'Interview scheduled',
      description: 'DesignStudio - UI/UX Designer',
      time: '3 days ago',
      icon: CheckCircle
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Welcome back!</h1>
          <p className="mt-2 text-text-secondary">
            Here's what's happening with your job search today.
          </p>
        </div>
        <Link
          to="/resume"
          className="btn-primary inline-flex items-center space-x-2 w-fit"
        >
          <Plus className="w-5 h-5" />
          <span>New Resume</span>
        </Link>
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={stat.title} {...stat} delay={index * 100} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <RecentActivity activities={recentActivities} />
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Resume Progress */}
          <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Resume Progress</h3>
            {state.resumes.length > 0 ? (
              <div className="space-y-4">
                {state.resumes.slice(0, 3).map((resume, index) => (
                  <div key={resume.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary">{resume.title || `Resume ${index + 1}`}</p>
                      <p className="text-sm text-text-secondary">
                        {Math.floor(Math.random() * 30 + 70)}% complete
                      </p>
                    </div>
                    <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-accent rounded-full"
                        style={{ width: `${Math.floor(Math.random() * 30 + 70)}%` }}
                      />
                    </div>
                  </div>
                ))}
                <Link
                  to="/resume"
                  className="inline-flex items-center text-accent hover:text-green-400 transition-colors"
                >
                  <span className="text-sm">View all resumes</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ) : (
              <div className="text-center py-6">
                <FileText className="w-12 h-12 text-text-secondary mx-auto mb-3" />
                <p className="text-text-secondary mb-4">No resumes yet</p>
                <Link to="/resume" className="btn-primary">
                  Create Your First Resume
                </Link>
              </div>
            )}
          </div>

          {/* AI Insights */}
          <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">AI Insights</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    Optimize your keywords
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    Add "React" and "TypeScript" to boost match rate by 15%
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    Follow up reminder
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    3 applications need follow-up this week
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}