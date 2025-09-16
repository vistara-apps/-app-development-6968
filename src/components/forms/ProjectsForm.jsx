import React from 'react'
import { Plus, Trash2, ExternalLink, Folder } from 'lucide-react'

export default function ProjectsForm({ data, onChange }) {
  const addProject = () => {
    const newProject = {
      id: Date.now().toString(),
      name: '',
      description: '',
      technologies: [],
      startDate: '',
      endDate: '',
      githubUrl: '',
      liveUrl: '',
      highlights: []
    }
    onChange([...data, newProject])
  }

  const updateProject = (index, field, value) => {
    const updated = data.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    )
    onChange(updated)
  }

  const removeProject = (index) => {
    onChange(data.filter((_, i) => i !== index))
  }

  const updateTechnologies = (index, techs) => {
    const technologies = techs.split(',').map(tech => tech.trim()).filter(Boolean)
    updateProject(index, 'technologies', technologies)
  }

  const addHighlight = (index) => {
    const updated = data.map((item, i) => 
      i === index ? { ...item, highlights: [...item.highlights, ''] } : item
    )
    onChange(updated)
  }

  const updateHighlight = (projIndex, highlightIndex, value) => {
    const updated = data.map((item, i) => 
      i === projIndex ? {
        ...item,
        highlights: item.highlights.map((h, hi) => hi === highlightIndex ? value : h)
      } : item
    )
    onChange(updated)
  }

  const removeHighlight = (projIndex, highlightIndex) => {
    const updated = data.map((item, i) => 
      i === projIndex ? {
        ...item,
        highlights: item.highlights.filter((_, hi) => hi !== highlightIndex)
      } : item
    )
    onChange(updated)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Projects</h2>
          <p className="text-text-secondary mt-1">
            Showcase your personal projects, side projects, and portfolio work.
          </p>
        </div>
        <button
          onClick={addProject}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg border border-border">
          <Folder className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No projects added yet</h3>
          <p className="text-text-secondary mb-4">Showcase your best work and side projects</p>
          <button onClick={addProject} className="btn-primary">
            Add Your First Project
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {data.map((project, index) => (
            <div key={project.id} className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-text-primary">
                  Project #{index + 1}
                </h3>
                <button
                  onClick={() => removeProject(index)}
                  className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={project.name}
                    onChange={(e) => updateProject(index, 'name', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                    placeholder="E-commerce Website"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Technologies Used
                  </label>
                  <input
                    type="text"
                    value={project.technologies.join(', ')}
                    onChange={(e) => updateTechnologies(index, e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                    placeholder="React, Node.js, MongoDB"
                  />
                  <p className="text-xs text-text-secondary mt-1">Separate technologies with commas</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Start Date
                  </label>
                  <input
                    type="month"
                    value={project.startDate}
                    onChange={(e) => updateProject(index, 'startDate', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    End Date
                  </label>
                  <input
                    type="month"
                    value={project.endDate}
                    onChange={(e) => updateProject(index, 'endDate', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={project.githubUrl}
                    onChange={(e) => updateProject(index, 'githubUrl', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                    placeholder="https://github.com/username/project"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={project.liveUrl}
                    onChange={(e) => updateProject(index, 'liveUrl', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                    placeholder="https://myproject.com"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Project Description
                </label>
                <textarea
                  value={project.description}
                  onChange={(e) => updateProject(index, 'description', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                  placeholder="Brief description of what the project does and its purpose..."
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-text-primary">
                    Key Features & Achievements
                  </label>
                  <button
                    onClick={() => addHighlight(index)}
                    className="text-sm text-accent hover:text-green-400 transition-colors"
                  >
                    + Add Feature
                  </button>
                </div>
                {project.highlights.map((highlight, highlightIndex) => (
                  <div key={highlightIndex} className="flex items-center space-x-3 mb-2">
                    <input
                      type="text"
                      value={highlight}
                      onChange={(e) => updateHighlight(index, highlightIndex, e.target.value)}
                      className="flex-1 px-4 py-2 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                      placeholder="Built responsive design with 95% mobile compatibility..."
                    />
                    <button
                      onClick={() => removeHighlight(index, highlightIndex)}
                      className="p-2 text-red-400 hover:text-red-300 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}