import React, { useState } from 'react'
import { Search, Filter, Crown, Eye, Download } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Templates() {
  const { state } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showPremiumOnly, setShowPremiumOnly] = useState(false)

  const categories = ['All', 'Professional', 'Creative', 'Executive', 'Modern', 'Minimalist']

  // Mock templates data - in real app, this would come from API
  const allTemplates = [
    {
      id: '1',
      name: 'Modern Professional',
      category: 'Professional',
      previewUrl: '/api/placeholder/300/400',
      isPremium: false,
      description: 'Clean and professional design perfect for corporate roles',
      downloads: 1250
    },
    {
      id: '2',
      name: 'Creative Designer',
      category: 'Creative',
      previewUrl: '/api/placeholder/300/400',
      isPremium: true,
      description: 'Eye-catching design for creative professionals',
      downloads: 890
    },
    {
      id: '3',
      name: 'Executive Classic',
      category: 'Executive',
      previewUrl: '/api/placeholder/300/400',
      isPremium: true,
      description: 'Elegant design for senior-level positions',
      downloads: 567
    },
    {
      id: '4',
      name: 'Tech Minimalist',
      category: 'Minimalist',
      previewUrl: '/api/placeholder/300/400',
      isPremium: false,
      description: 'Simple and clean for tech professionals',
      downloads: 2100
    },
    {
      id: '5',
      name: 'Modern Executive',
      category: 'Modern',
      previewUrl: '/api/placeholder/300/400',
      isPremium: true,
      description: 'Contemporary design with executive appeal',
      downloads: 445
    },
    {
      id: '6',
      name: 'Simple Professional',
      category: 'Professional',
      previewUrl: '/api/placeholder/300/400',
      isPremium: false,
      description: 'Straightforward design that focuses on content',
      downloads: 1890
    }
  ]

  const filteredTemplates = allTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory
    const matchesPremium = !showPremiumOnly || template.isPremium
    
    return matchesSearch && matchesCategory && matchesPremium
  })

  const useTemplate = (template) => {
    console.log('Using template:', template.name)
    // This would navigate to resume builder with the selected template
    window.location.href = '/resume'
  }

  const previewTemplate = (template) => {
    console.log('Previewing template:', template.name)
    // This would open a preview modal or page
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Resume Templates</h1>
        <p className="mt-2 text-text-secondary">
          Choose from our collection of professionally designed templates
        </p>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-text-secondary" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Premium Filter */}
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={showPremiumOnly}
              onChange={(e) => setShowPremiumOnly(e.target.checked)}
              className="rounded border-border text-primary focus:ring-primary"
            />
            <span className="text-text-primary flex items-center space-x-1">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span>Premium only</span>
            </span>
          </label>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template, index) => (
          <div
            key={template.id}
            className="group bg-surface rounded-lg border border-border overflow-hidden shadow-card hover:shadow-lg transition-all duration-200 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Template Preview */}
            <div className="relative aspect-[3/4] bg-card overflow-hidden">
              <img
                src={template.previewUrl}
                alt={template.name}
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
              />
              
              {/* Premium Badge */}
              {template.isPremium && (
                <div className="absolute top-3 right-3">
                  <div className="bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                    <Crown className="w-3 h-3" />
                    <span>PRO</span>
                  </div>
                </div>
              )}

              {/* Overlay Actions */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex space-x-3">
                  <button
                    onClick={() => previewTemplate(template)}
                    className="p-3 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => useTemplate(template)}
                    className="p-3 bg-primary text-white rounded-full hover:bg-blue-600 transition-colors"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Template Info */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                  {template.name}
                </h3>
                <span className="text-xs bg-card text-text-secondary px-2 py-1 rounded-full">
                  {template.category}
                </span>
              </div>
              
              <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                {template.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">
                  {template.downloads.toLocaleString()} downloads
                </span>
                
                <button
                  onClick={() => useTemplate(template)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    template.isPremium && state.user.subscriptionTier === 'free'
                      ? 'bg-card text-text-secondary cursor-not-allowed'
                      : 'bg-primary text-white hover:bg-blue-600'
                  }`}
                  disabled={template.isPremium && state.user.subscriptionTier === 'free'}
                >
                  {template.isPremium && state.user.subscriptionTier === 'free' 
                    ? 'Pro Required' 
                    : 'Use Template'
                  }
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-card rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No templates found</h3>
          <p className="text-text-secondary">Try adjusting your filters to see more results</p>
        </div>
      )}

      {/* Upgrade CTA */}
      {state.user.subscriptionTier === 'free' && (
        <div className="bg-gradient-to-r from-purple-500 to-orange-500 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-white mb-2">Unlock Premium Templates</h3>
          <p className="text-white/90 mb-4">
            Get access to our exclusive collection of professional templates
          </p>
          <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Upgrade to Pro
          </button>
        </div>
      )}
    </div>
  )
}