import React, { useState } from 'react'
import { Plus, Trash2, Calendar } from 'lucide-react'

export default function ExperienceForm({ data, onChange }) {
  const [editingIndex, setEditingIndex] = useState(null)

  const addExperience = () => {
    const newExperience = {
      id: Date.now().toString(),
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      highlights: []
    }
    onChange([...data, newExperience])
    setEditingIndex(data.length)
  }

  const updateExperience = (index, field, value) => {
    const updated = data.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    )
    onChange(updated)
  }

  const removeExperience = (index) => {
    onChange(data.filter((_, i) => i !== index))
    if (editingIndex === index) setEditingIndex(null)
  }

  const addHighlight = (index) => {
    const updated = data.map((item, i) => 
      i === index ? { ...item, highlights: [...item.highlights, ''] } : item
    )
    onChange(updated)
  }

  const updateHighlight = (expIndex, highlightIndex, value) => {
    const updated = data.map((item, i) => 
      i === expIndex ? {
        ...item,
        highlights: item.highlights.map((h, hi) => hi === highlightIndex ? value : h)
      } : item
    )
    onChange(updated)
  }

  const removeHighlight = (expIndex, highlightIndex) => {
    const updated = data.map((item, i) => 
      i === expIndex ? {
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
          <h2 className="text-xl font-semibold text-text-primary">Work Experience</h2>
          <p className="text-text-secondary mt-1">
            Add your work experience in reverse chronological order.
          </p>
        </div>
        <button
          onClick={addExperience}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg border border-border">
          <Calendar className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No experience added yet</h3>
          <p className="text-text-secondary mb-4">Add your work experience to get started</p>
          <button onClick={addExperience} className="btn-primary">
            Add Your First Experience
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {data.map((experience, index) => (
            <div key={experience.id} className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-text-primary">
                  Experience #{index + 1}
                </h3>
                <button
                  onClick={() => removeExperience(index)}
                  className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    value={experience.jobTitle}
                    onChange={(e) => updateExperience(index, 'jobTitle', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                    placeholder="Frontend Developer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Company *
                  </label>
                  <input
                    type="text"
                    value={experience.company}
                    onChange={(e) => updateExperience(index, 'company', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                    placeholder="TechCorp Inc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={experience.location}
                    onChange={(e) => updateExperience(index, 'location', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                    placeholder="San Francisco, CA"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-text-primary">
                    Employment Period
                  </label>
                  <div className="flex space-x-3">
                    <input
                      type="month"
                      value={experience.startDate}
                      onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                      className="flex-1 px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                    />
                    {!experience.current && (
                      <input
                        type="month"
                        value={experience.endDate}
                        onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                        className="flex-1 px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                      />
                    )}
                  </div>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={experience.current}
                      onChange={(e) => updateExperience(index, 'current', e.target.checked)}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-text-secondary">I currently work here</span>
                  </label>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Job Description
                </label>
                <textarea
                  value={experience.description}
                  onChange={(e) => updateExperience(index, 'description', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                  placeholder="Briefly describe your role and responsibilities..."
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-text-primary">
                    Key Achievements
                  </label>
                  <button
                    onClick={() => addHighlight(index)}
                    className="text-sm text-accent hover:text-green-400 transition-colors"
                  >
                    + Add Achievement
                  </button>
                </div>
                {experience.highlights.map((highlight, highlightIndex) => (
                  <div key={highlightIndex} className="flex items-center space-x-3 mb-2">
                    <input
                      type="text"
                      value={highlight}
                      onChange={(e) => updateHighlight(index, highlightIndex, e.target.value)}
                      className="flex-1 px-4 py-2 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
                      placeholder="Increased user engagement by 25% through..."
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