import React from 'react'

export default function ResumePreview({ resumeData }) {
  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString + '-01')
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
  }

  return (
    <div className="h-full bg-white text-gray-900 overflow-auto">
      <div className="max-w-2xl mx-auto p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {resumeData.personal.firstName} {resumeData.personal.lastName}
          </h1>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            {resumeData.personal.email && (
              <span>{resumeData.personal.email}</span>
            )}
            {resumeData.personal.phone && (
              <span>{resumeData.personal.phone}</span>
            )}
            {resumeData.personal.location && (
              <span>{resumeData.personal.location}</span>
            )}
            {resumeData.personal.website && (
              <span>{resumeData.personal.website}</span>
            )}
          </div>
        </div>

        {/* Summary */}
        {resumeData.personal.summary && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {resumeData.personal.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {resumeData.experience && resumeData.experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-1">
              Work Experience
            </h2>
            <div className="space-y-6">
              {resumeData.experience.map((exp, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{exp.jobTitle}</h3>
                      <h4 className="text-md font-medium text-blue-600">{exp.company}</h4>
                      {exp.location && (
                        <p className="text-sm text-gray-600">{exp.location}</p>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 sm:text-right">
                      <span>{formatDate(exp.startDate)}</span>
                      <span> - </span>
                      <span>{exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-gray-700 mb-2">{exp.description}</p>
                  )}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {exp.highlights.filter(h => h.trim()).map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resumeData.education && resumeData.education.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-1">
              Education
            </h2>
            <div className="space-y-4">
              {resumeData.education.map((edu, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{edu.degree}</h3>
                      {edu.field && (
                        <h4 className="text-md font-medium text-blue-600">{edu.field}</h4>
                      )}
                      <h4 className="text-md text-gray-700">{edu.institution}</h4>
                      {edu.location && (
                        <p className="text-sm text-gray-600">{edu.location}</p>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 sm:text-right">
                      <span>{formatDate(edu.startDate)}</span>
                      <span> - </span>
                      <span>{formatDate(edu.endDate)}</span>
                      {edu.gpa && (
                        <div>GPA: {edu.gpa}</div>
                      )}
                    </div>
                  </div>
                  {edu.description && (
                    <p className="text-gray-700">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {resumeData.skills && resumeData.skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-1">
              Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Technical', 'Soft Skills', 'Languages', 'Tools', 'Certifications'].map(category => {
                const categorySkills = resumeData.skills.filter(skill => skill.category === category)
                if (categorySkills.length === 0) return null
                
                return (
                  <div key={category}>
                    <h3 className="font-semibold text-gray-900 mb-2">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {categorySkills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Projects */}
        {resumeData.projects && resumeData.projects.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-blue-600 pb-1">
              Projects
            </h2>
            <div className="space-y-6">
              {resumeData.projects.map((project, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {project.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 sm:text-right">
                      <span>{formatDate(project.startDate)}</span>
                      <span> - </span>
                      <span>{formatDate(project.endDate)}</span>
                    </div>
                  </div>
                  {project.description && (
                    <p className="text-gray-700 mb-2">{project.description}</p>
                  )}
                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="list-disc list-inside space-y-1 text-gray-700 mb-2">
                      {project.highlights.filter(h => h.trim()).map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                  <div className="flex gap-4 text-sm">
                    {project.githubUrl && (
                      <a href={project.githubUrl} className="text-blue-600 hover:underline">
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} className="text-blue-600 hover:underline">
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}