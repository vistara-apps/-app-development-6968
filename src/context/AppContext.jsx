import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: '1',
    email: 'user@example.com',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString()
  },
  currentResume: null,
  resumes: [],
  applications: [],
  templates: [
    {
      id: '1',
      name: 'Modern Professional',
      category: 'Professional',
      previewUrl: '/api/placeholder/300/400',
      isPremium: false
    },
    {
      id: '2',
      name: 'Creative Designer',
      category: 'Creative',
      previewUrl: '/api/placeholder/300/400',
      isPremium: true
    },
    {
      id: '3',
      name: 'Executive Classic',
      category: 'Executive',
      previewUrl: '/api/placeholder/300/400',
      isPremium: true
    }
  ],
  jobs: [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      salary: '$120k - $160k',
      posted: '2 days ago',
      status: 'not_applied'
    },
    {
      id: '2',
      title: 'UI/UX Designer',
      company: 'DesignStudio',
      location: 'Remote',
      salary: '$90k - $120k',
      posted: '1 week ago',
      status: 'applied'
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_RESUME':
      return { ...state, currentResume: action.payload }
    case 'ADD_RESUME':
      return { ...state, resumes: [...state.resumes, action.payload] }
    case 'UPDATE_RESUME':
      return {
        ...state,
        resumes: state.resumes.map(resume => 
          resume.id === action.payload.id ? action.payload : resume
        ),
        currentResume: state.currentResume?.id === action.payload.id ? action.payload : state.currentResume
      }
    case 'ADD_APPLICATION':
      return { ...state, applications: [...state.applications, action.payload] }
    case 'UPDATE_APPLICATION':
      return {
        ...state,
        applications: state.applications.map(app => 
          app.id === action.payload.id ? action.payload : app
        )
      }
    case 'UPDATE_JOB_STATUS':
      return {
        ...state,
        jobs: state.jobs.map(job => 
          job.id === action.payload.jobId ? { ...job, status: action.payload.status } : job
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedResumes = localStorage.getItem('resumeflow-resumes')
    const savedApplications = localStorage.getItem('resumeflow-applications')
    
    if (savedResumes) {
      const resumes = JSON.parse(savedResumes)
      resumes.forEach(resume => dispatch({ type: 'ADD_RESUME', payload: resume }))
    }
    
    if (savedApplications) {
      const applications = JSON.parse(savedApplications)
      applications.forEach(app => dispatch({ type: 'ADD_APPLICATION', payload: app }))
    }
  }, [])

  // Save data to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('resumeflow-resumes', JSON.stringify(state.resumes))
  }, [state.resumes])

  useEffect(() => {
    localStorage.setItem('resumeflow-applications', JSON.stringify(state.applications))
  }, [state.applications])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}