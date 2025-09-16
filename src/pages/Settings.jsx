import React, { useState } from 'react'
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Download, 
  Trash2, 
  Save,
  Crown,
  Check
} from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Settings() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    website: 'https://johndoe.dev'
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    jobAlerts: true,
    applicationUpdates: true,
    weeklyReport: false,
    marketingEmails: false
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy', icon: Shield },
    { id: 'billing', name: 'Billing', icon: CreditCard }
  ]

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Basic templates',
        'Limited AI suggestions',
        '1 PDF export per month',
        'Basic analytics'
      ],
      current: state.user.subscriptionTier === 'free'
    },
    {
      name: 'Pro',
      price: '$9',
      period: 'month',
      features: [
        'Premium templates',
        'Unlimited AI suggestions',
        'Unlimited PDF exports',
        'Advanced analytics',
        'LinkedIn integration',
        'Priority support'
      ],
      current: state.user.subscriptionTier === 'pro',
      popular: true
    },
    {
      name: 'Team',
      price: '$29',
      period: 'month',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Custom branding',
        'API access',
        'Dedicated support'
      ],
      current: state.user.subscriptionTier === 'team'
    }
  ]

  const handleProfileSave = () => {
    console.log('Saving profile data:', profileData)
    // This would save to the backend
  }

  const handleNotificationSave = () => {
    console.log('Saving notification settings:', notifications)
    // This would save to the backend
  }

  const handlePlanChange = (planName) => {
    console.log('Changing plan to:', planName)
    // This would integrate with Stripe or payment processor
  }

  const handleExportData = () => {
    console.log('Exporting user data...')
    // This would generate and download user data
  }

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      console.log('Deleting account...')
      // This would delete the account
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="mt-2 text-text-secondary">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Tab Navigation */}
        <div className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 text-left
                  ${activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-card'
                  }
                `}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
              <h2 className="text-xl font-semibold text-text-primary mb-6">Profile Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={profileData.firstName}
                    onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={profileData.lastName}
                    onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    value={profileData.website}
                    onChange={(e) => setProfileData({...profileData, website: e.target.value})}
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                  />
                </div>
              </div>

              <button
                onClick={handleProfileSave}
                className="btn-primary flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
              <h2 className="text-xl font-semibold text-text-primary mb-6">Notification Preferences</h2>
              
              <div className="space-y-4 mb-6">
                {Object.entries(notifications).map(([key, value]) => (
                  <label key={key} className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-text-primary capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <p className="text-sm text-text-secondary">
                        {key === 'emailNotifications' && 'Receive email notifications for important updates'}
                        {key === 'jobAlerts' && 'Get notified about new job matches'}
                        {key === 'applicationUpdates' && 'Updates on your job applications'}
                        {key === 'weeklyReport' && 'Weekly summary of your job search progress'}
                        {key === 'marketingEmails' && 'Promotional emails and feature updates'}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => setNotifications({...notifications, [key]: e.target.checked})}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                  </label>
                ))}
              </div>

              <button
                onClick={handleNotificationSave}
                className="btn-primary flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Preferences</span>
              </button>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
              <h2 className="text-xl font-semibold text-text-primary mb-6">Privacy & Data</h2>
              
              <div className="space-y-6">
                <div className="border border-border rounded-lg p-4">
                  <h3 className="font-medium text-text-primary mb-2">Export Your Data</h3>
                  <p className="text-sm text-text-secondary mb-4">
                    Download a copy of all your data including resumes, applications, and analytics.
                  </p>
                  <button
                    onClick={handleExportData}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Data</span>
                  </button>
                </div>

                <div className="border border-red-500/20 rounded-lg p-4">
                  <h3 className="font-medium text-red-400 mb-2">Delete Account</h3>
                  <p className="text-sm text-text-secondary mb-4">
                    Permanently delete your account and all associated data. This action cannot be undone.
                  </p>
                  <button
                    onClick={handleDeleteAccount}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Account</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              {/* Current Plan */}
              <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
                <h2 className="text-xl font-semibold text-text-primary mb-4">Current Plan</h2>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Crown className="w-5 h-5 text-yellow-400" />
                    <div>
                      <span className="font-medium text-text-primary capitalize">
                        {state.user.subscriptionTier} Plan
                      </span>
                      <p className="text-sm text-text-secondary">
                        {state.user.subscriptionTier === 'free' 
                          ? 'Free forever' 
                          : 'Renews monthly'
                        }
                      </p>
                    </div>
                  </div>
                  {state.user.subscriptionTier !== 'free' && (
                    <button className="text-sm text-red-400 hover:text-red-300 transition-colors">
                      Cancel Subscription
                    </button>
                  )}
                </div>
              </div>

              {/* Available Plans */}
              <div className="bg-surface rounded-lg border border-border p-6 shadow-card">
                <h2 className="text-xl font-semibold text-text-primary mb-6">Available Plans</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {plans.map((plan) => (
                    <div
                      key={plan.name}
                      className={`
                        relative rounded-lg border p-6 transition-all duration-200
                        ${plan.current 
                          ? 'border-accent bg-accent/5' 
                          : 'border-border hover:border-accent/50'
                        }
                        ${plan.popular ? 'ring-2 ring-accent' : ''}
                      `}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                            Most Popular
                          </span>
                        </div>
                      )}
                      
                      <div className="text-center mb-6">
                        <h3 className="text-lg font-semibold text-text-primary">{plan.name}</h3>
                        <div className="mt-2">
                          <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
                          <span className="text-text-secondary">/{plan.period}</span>
                        </div>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <Check className="w-4 h-4 text-accent flex-shrink-0" />
                            <span className="text-sm text-text-secondary">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => handlePlanChange(plan.name)}
                        disabled={plan.current}
                        className={`
                          w-full py-3 rounded-lg font-medium transition-colors
                          ${plan.current
                            ? 'bg-card text-text-secondary cursor-not-allowed'
                            : 'bg-primary text-white hover:bg-blue-600'
                          }
                        `}
                      >
                        {plan.current ? 'Current Plan' : `Upgrade to ${plan.name}`}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}