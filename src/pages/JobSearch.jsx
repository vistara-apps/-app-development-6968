import React, { useState } from 'react'
import { Search, MapPin, Clock, Bookmark, ExternalLink, Filter, Briefcase } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function JobSearch() {
  const { state, dispatch } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [locationFilter, setLocationFilter] = useState('')
  const [jobTypeFilter, setJobTypeFilter] = useState('All')
  const [salaryFilter, setSalaryFilter] = useState('All')

  const jobTypes = ['All', 'Full-time', 'Part-time', 'Contract', 'Remote']
  const salaryRanges = ['All', '$50k - $80k', '$80k - $120k', '$120k - $160k', '$160k+']

  // Mock jobs data - in real app, this would come from job board APIs
  const allJobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $160k',
      posted: '2 days ago',
      status: 'not_applied',
      description: 'We are looking for a senior frontend developer to join our growing team...',
      requirements: ['React', 'TypeScript', '5+ years experience'],
      benefits: ['Health insurance', 'Stock options', 'Remote work'],
      matchScore: 95
    },
    {
      id: '2',
      title: 'UI/UX Designer',
      company: 'DesignStudio',
      location: 'Remote',
      type: 'Full-time',
      salary: '$90k - $120k',
      posted: '1 week ago',
      status: 'applied',
      description: 'Join our design team to create beautiful and intuitive user experiences...',
      requirements: ['Figma', 'Design Systems', '3+ years experience'],
      benefits: ['Flexible hours', 'Learning budget', 'Health insurance'],
      matchScore: 88
    },
    {
      id: '3',
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$100k - $140k',
      posted: '3 days ago',
      status: 'not_applied',
      description: 'Looking for a full stack developer to help build our next-generation platform...',
      requirements: ['Node.js', 'React', 'PostgreSQL', '4+ years experience'],
      benefits: ['Equity', 'Unlimited PTO', 'Gym membership'],
      matchScore: 82
    },
    {
      id: '4',
      title: 'Frontend Developer',
      company: 'WebAgency',
      location: 'Austin, TX',
      type: 'Contract',
      salary: '$80k - $110k',
      posted: '5 days ago',
      status: 'not_applied',
      description: 'Contract position for frontend development on client projects...',
      requirements: ['Vue.js', 'CSS', 'JavaScript', '2+ years experience'],
      benefits: ['Flexible schedule', 'Remote friendly'],
      matchScore: 76
    }
  ]

  const filteredJobs = allJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase())
    const matchesType = jobTypeFilter === 'All' || job.type === jobTypeFilter
    const matchesSalary = salaryFilter === 'All' // Simplified for demo
    
    return matchesSearch && matchesLocation && matchesType && matchesSalary
  })

  const updateJobStatus = (jobId, status) => {
    dispatch({ type: 'UPDATE_JOB_STATUS', payload: { jobId, status } })
    
    // If applying, also add to applications
    if (status === 'applied') {
      const job = allJobs.find(j => j.id === jobId)
      if (job) {
        const application = {
          id: Date.now().toString(),
          userId: state.user.id,
          jobId: job.id,
          jobTitle: job.title,
          company: job.company,
          status: 'applied',
          appliedDate: new Date().toISOString(),
          notes: ''
        }
        dispatch({ type: 'ADD_APPLICATION', payload: application })
      }
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'applied': return 'bg-blue-500'
      case 'interviewing': return 'bg-yellow-500'
      case 'offer': return 'bg-green-500'
      case 'rejected': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getMatchScoreColor = (score) => {
    if (score >= 90) return 'text-green-400'
    if (score >= 80) return 'text-yellow-400'
    if (score >= 70) return 'text-orange-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Job Search</h1>
        <p className="mt-2 text-text-secondary">
          Find your next opportunity with AI-powered job matching
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Job Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Job title or company"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
            />
          </div>

          {/* Location */}
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
            />
          </div>

          {/* Job Type */}
          <select
            value={jobTypeFilter}
            onChange={(e) => setJobTypeFilter(e.target.value)}
            className="px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
          >
            {jobTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          {/* Salary */}
          <select
            value={salaryFilter}
            onChange={(e) => setSalaryFilter(e.target.value)}
            className="px-4 py-3 bg-card border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
          >
            {salaryRanges.map(range => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">
            {filteredJobs.length} jobs found
          </h2>
          <p className="text-text-secondary">Sorted by AI match score</p>
        </div>
        <button className="btn-secondary flex items-center space-x-2">
          <Filter className="w-4 h-4" />
          <span>More Filters</span>
        </button>
      </div>

      {/* Job Listings */}
      {filteredJobs.length === 0 ? (
        <div className="text-center py-12 bg-surface rounded-lg border border-border">
          <Briefcase className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No jobs found</h3>
          <p className="text-text-secondary">Try adjusting your search criteria</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredJobs.map((job, index) => (
            <div
              key={job.id}
              className="bg-surface rounded-lg border border-border p-6 hover:border-accent transition-all duration-200 shadow-card animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
                {/* Job Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-text-primary mb-1">
                        {job.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-text-secondary">
                        <span className="font-medium">{job.company}</span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{job.posted}</span>
                        </span>
                      </div>
                    </div>
                    
                    {/* Match Score */}
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${getMatchScoreColor(job.matchScore)}`}>
                        {job.matchScore}%
                      </div>
                      <div className="text-xs text-text-secondary">AI Match</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-card text-text-primary rounded-full text-sm">
                      {job.type}
                    </span>
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">
                      {job.salary}
                    </span>
                    {job.status !== 'not_applied' && (
                      <span className={`px-3 py-1 ${getStatusColor(job.status)} text-white rounded-full text-sm font-medium capitalize`}>
                        {job.status}
                      </span>
                    )}
                  </div>

                  <p className="text-text-secondary mb-4 line-clamp-2">
                    {job.description}
                  </p>

                  {/* Requirements */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-text-primary mb-2">Requirements:</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.requirements.map((req, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-primary/20 text-primary rounded text-sm"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col space-y-3 lg:ml-6">
                  {job.status === 'not_applied' ? (
                    <button
                      onClick={() => updateJobStatus(job.id, 'applied')}
                      className="btn-primary whitespace-nowrap"
                    >
                      Apply Now
                    </button>
                  ) : (
                    <button className="btn-secondary whitespace-nowrap">
                      View Application
                    </button>
                  )}
                  
                  <div className="flex space-x-2">
                    <button className="p-2 text-text-secondary hover:text-accent hover:bg-card rounded-lg transition-colors">
                      <Bookmark className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-text-secondary hover:text-accent hover:bg-card rounded-lg transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More */}
      {filteredJobs.length > 0 && (
        <div className="text-center">
          <button className="btn-secondary">
            Load More Jobs
          </button>
        </div>
      )}
    </div>
  )
}