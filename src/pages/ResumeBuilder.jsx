import React, { useState, useEffect } from 'react'
import { Save, Download, Sparkles, Eye, ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ResumeEditor from '../components/ResumeEditor'
import ResumePreview from '../components/ResumePreview'
import AIHelper from '../components/AIHelper'

export default function ResumeBuilder() {
  const { state, dispatch } = useApp()
  const [activeSection, setActiveSection] = useState('personal')
  const [showPreview, setShowPreview] = useState(false)
  const [isAIHelperOpen, setIsAIHelperOpen] = useState(false)
  const [resumeData, setResumeData] = useState({
    id: null,
    personal: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    projects: []
  })

  useEffect(() => {
    if (state.currentResume) {
      setResumeData(state.currentResume)
    }
  }, [state.currentResume])

  const sections = [
    { id: 'personal', name: 'Personal Info', required: true },
    { id: 'experience', name: 'Experience', required: true },
    { id: 'education', name: 'Education', required: true },
    { id: 'skills', name: 'Skills', required: false },
    { id: 'projects', name: 'Projects', required: false }
  ]

  const handleSave = () => {
    const resumeToSave = {
      ...resumeData,
      id: resumeData.id || Date.now().toString(),
      updatedAt: new Date().toISOString(),
      title: `${resumeData.personal.firstName} ${resumeData.personal.lastName} Resume` || 'Untitled Resume'
    }

    if (resumeData.id) {
      dispatch({ type: 'UPDATE_RESUME', payload: resumeToSave })
    } else {
      dispatch({ type: 'ADD_RESUME', payload: resumeToSave })
    }

    dispatch({ type: 'SET_CURRENT_RESUME', payload: resumeToSave })
    setResumeData(resumeToSave)
  }

  const handleExport = () => {
    // This would integrate with a PDF generation library
    console.log('Exporting resume as PDF...', resumeData)
    alert('PDF export feature would be implemented here!')
  }

  const updateResumeData = (section, data) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }))
  }

  const getCompletionPercentage = () => {
    let completed = 0
    let total = 0

    sections.forEach(section => {
      if (section.required) {
        total++
        const sectionData = resumeData[section.id]
        
        if (section.id === 'personal') {
          const required = ['firstName', 'lastName', 'email', 'phone']
          const filled = required.filter(field => sectionData[field]?.trim()).length
          if (filled === required.length) completed++
        } else if (Array.isArray(sectionData) && sectionData.length > 0) {
          completed++
        }
      }
    })

    return Math.round((completed / total) * 100)
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 mb-6">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => window.history.back()}
            className="p-2 hover:bg-card rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Resume Builder</h1>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-32 h-2 bg-border rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent rounded-full transition-all duration-500"
                  style={{ width: `${getCompletionPercentage()}%` }}
                />
              </div>
              <span className="text-sm text-text-secondary">{getCompletionPercentage()}% complete</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsAIHelperOpen(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Helper</span>
          </button>
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="btn-secondary flex items-center space-x-2"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">Preview</span>
          </button>
          <button
            onClick={handleSave}
            className="btn-secondary flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline">Save</span>
          </button>
          <button
            onClick={handleExport}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export PDF</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Editor */}
        <div className={`flex-1 ${showPreview ? 'hidden lg:block lg:w-1/2' : 'w-full'}`}>
          <ResumeEditor
            sections={sections}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            resumeData={resumeData}
            updateResumeData={updateResumeData}
          />
        </div>

        {/* Preview */}
        {showPreview && (
          <div className="w-full lg:w-1/2 border-l border-border">
            <ResumePreview resumeData={resumeData} />
          </div>
        )}
      </div>

      {/* AI Helper Modal */}
      {isAIHelperOpen && (
        <AIHelper
          resumeData={resumeData}
          activeSection={activeSection}
          onClose={() => setIsAIHelperOpen(false)}
          onSuggestionApply={(section, data) => {
            updateResumeData(section, data)
            setIsAIHelperOpen(false)
          }}
        />
      )}
    </div>
  )
}