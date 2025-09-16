import React, { useState } from 'react'
import { Plus, X, Code } from 'lucide-react'

export default function SkillsForm({ data, onChange }) {
  const [newSkill, setNewSkill] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Technical')

  const categories = ['Technical', 'Soft Skills', 'Languages', 'Tools', 'Certifications']

  const addSkill = () => {
    if (newSkill.trim()) {
      const skill = {
        id: Date.now().toString(),
        name: newSkill.trim(),
        category: selectedCategory,
        level: 'Intermediate'
      }
      onChange([...data, skill])
      setNewSkill('')
    }
  }

  const removeSkill = (id) => {
    onChange(data.filter(skill => skill.id !== id))
  }

  const updateSkillLevel = (id, level) => {
    onChange(data.map(skill => 
      skill.id === id ? { ...skill, level } : skill
    ))
  }

  const skillsByCategory = categories.reduce((acc, category) => {
    acc[category] = data.filter(skill => skill.category === category)
    return acc
  }, {})

  const levelColors = {
    'Beginner': 'bg-yellow-500',
    'Intermediate': 'bg-orange-500',
    'Advanced': 'bg-green-500',
    'Expert': 'bg-purple-500'
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary">Skills</h2>
        <p className="text-text-secondary mt-1">
          Add your technical skills, soft skills, languages, and certifications.
        </p>
      </div>

      {/* Add new skill */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-medium text-text-primary mb-4">Add New Skill</h3>
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addSkill()}
            className="flex-1 px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary placeholder-text-secondary"
            placeholder="React, JavaScript, Communication..."
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 bg-surface border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <button
            onClick={addSkill}
            className="btn-primary flex items-center space-x-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </div>
      </div>

      {/* Skills by category */}
      {data.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg border border-border">
          <Code className="w-12 h-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No skills added yet</h3>
          <p className="text-text-secondary">Add your skills to showcase your expertise</p>
        </div>
      ) : (
        <div className="space-y-6">
          {categories.map(category => {
            const categorySkills = skillsByCategory[category]
            if (categorySkills.length === 0) return null

            return (
              <div key={category} className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-lg font-medium text-text-primary mb-4">{category}</h3>
                <div className="space-y-3">
                  {categorySkills.map(skill => (
                    <div key={skill.id} className="flex items-center justify-between bg-surface p-3 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium text-text-primary">{skill.name}</span>
                        <div className={`px-2 py-1 rounded text-xs text-white ${levelColors[skill.level]}`}>
                          {skill.level}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <select
                          value={skill.level}
                          onChange={(e) => updateSkillLevel(skill.id, e.target.value)}
                          className="text-sm px-2 py-1 bg-card border border-border rounded focus:ring-1 focus:ring-primary text-text-primary"
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="Expert">Expert</option>
                        </select>
                        <button
                          onClick={() => removeSkill(skill.id)}
                          className="p-1 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}