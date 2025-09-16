import React from 'react'
import PersonalInfoForm from './forms/PersonalInfoForm'
import ExperienceForm from './forms/ExperienceForm'
import EducationForm from './forms/EducationForm'
import SkillsForm from './forms/SkillsForm'
import ProjectsForm from './forms/ProjectsForm'

export default function ResumeEditor({ 
  sections, 
  activeSection, 
  setActiveSection, 
  resumeData, 
  updateResumeData 
}) {
  const renderSectionForm = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <PersonalInfoForm
            data={resumeData.personal}
            onChange={(data) => updateResumeData('personal', data)}
          />
        )
      case 'experience':
        return (
          <ExperienceForm
            data={resumeData.experience}
            onChange={(data) => updateResumeData('experience', data)}
          />
        )
      case 'education':
        return (
          <EducationForm
            data={resumeData.education}
            onChange={(data) => updateResumeData('education', data)}
          />
        )
      case 'skills':
        return (
          <SkillsForm
            data={resumeData.skills}
            onChange={(data) => updateResumeData('skills', data)}
          />
        )
      case 'projects':
        return (
          <ProjectsForm
            data={resumeData.projects}
            onChange={(data) => updateResumeData('projects', data)}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="h-full flex">
      {/* Section Navigation */}
      <div className="w-64 bg-surface border-r border-border">
        <div className="p-4">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Sections</h3>
          <nav className="space-y-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`
                  w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-between
                  ${activeSection === section.id
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-card'
                  }
                `}
              >
                <span className="font-medium">{section.name}</span>
                {section.required && (
                  <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">
                    Required
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 p-6 overflow-auto">
        {renderSectionForm()}
      </div>
    </div>
  )
}