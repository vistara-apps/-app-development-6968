import React, { useState } from 'react'
import { X, Sparkles, Loader, Lightbulb } from 'lucide-react'

export default function AIHelper({ resumeData, activeSection, onClose, onSuggestionApply }) {
  const [isLoading, setIsLoading] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [selectedType, setSelectedType] = useState('improve')

  const suggestionTypes = [
    { id: 'improve', name: 'Improve Content', description: 'Enhance existing content with better phrasing' },
    { id: 'keywords', name: 'Add Keywords', description: 'Suggest industry-relevant keywords' },
    { id: 'format', name: 'Format Tips', description: 'Improve structure and formatting' }
  ]

  // Mock AI suggestions - in real app, this would call OpenAI API
  const generateSuggestions = async () => {
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const mockSuggestions = {
      improve: [
        {
          title: 'Enhance Professional Summary',
          content: 'Consider adding specific metrics and achievements to make your summary more impactful.',
          example: 'Experienced frontend developer with 5+ years building responsive web applications that serve 100K+ users daily.'
        },
        {
          title: 'Quantify Achievements',
          content: 'Add numbers and percentages to make your accomplishments more concrete.',
          example: 'Increased user engagement by 35% through implementation of interactive UI components.'
        }
      ],
      keywords: [
        {
          title: 'Technical Skills Keywords',
          content: 'Consider adding these trending keywords for your field:',
          example: 'React, TypeScript, GraphQL, AWS, Microservices, Agile, CI/CD'
        },
        {
          title: 'Industry Buzzwords',
          content: 'Include these relevant industry terms:',
          example: 'Full-stack development, RESTful APIs, Cloud computing, DevOps'
        }
      ],
      format: [
        {
          title: 'Section Organization',
          content: 'Consider reordering sections for better impact',
          example: 'Lead with Experience, then Skills, Education, and Projects last'
        },
        {
          title: 'Bullet Point Structure',
          content: 'Use action verbs to start each bullet point',
          example: 'Developed, Implemented, Optimized, Led, Collaborated'
        }
      ]
    }

    setSuggestions(mockSuggestions[selectedType] || [])
    setIsLoading(false)
  }

  const applySuggestion = (suggestion) => {
    // This would apply the suggestion to the current section
    console.log('Applying suggestion:', suggestion)
    onSuggestionApply(activeSection, suggestion)
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-black bg-opacity-50" onClick={onClose} />
        
        <div className="inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-surface shadow-xl rounded-lg border border-border">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">AI Resume Helper</h3>
                <p className="text-sm text-text-secondary">Get AI-powered suggestions to improve your resume</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-text-secondary hover:text-text-primary hover:bg-card rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Suggestion Types */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-text-primary mb-3">
                What would you like help with?
              </label>
              <div className="grid grid-cols-1 gap-3">
                {suggestionTypes.map((type) => (
                  <label
                    key={type.id}
                    className={`
                      flex items-start space-x-3 p-4 rounded-lg border cursor-pointer transition-all
                      ${selectedType === type.id
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                      }
                    `}
                  >
                    <input
                      type="radio"
                      name="suggestionType"
                      value={type.id}
                      checked={selectedType === type.id}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="mt-1 text-accent focus:ring-accent"
                    />
                    <div>
                      <h4 className="font-medium text-text-primary">{type.name}</h4>
                      <p className="text-sm text-text-secondary">{type.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateSuggestions}
              disabled={isLoading}
              className="w-full btn-primary flex items-center justify-center space-x-2 mb-6"
            >
              {isLoading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  <span>Generating suggestions...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Suggestions</span>
                </>
              )}
            </button>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="space-y-4">
                <h4 className="font-semibold text-text-primary flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-yellow-400" />
                  <span>AI Suggestions</span>
                </h4>
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="bg-card rounded-lg border border-border p-4">
                    <h5 className="font-medium text-text-primary mb-2">{suggestion.title}</h5>
                    <p className="text-sm text-text-secondary mb-3">{suggestion.content}</p>
                    {suggestion.example && (
                      <div className="bg-surface rounded-lg p-3 mb-3">
                        <p className="text-xs text-text-secondary mb-1">Example:</p>
                        <p className="text-sm text-text-primary font-mono">{suggestion.example}</p>
                      </div>
                    )}
                    <button
                      onClick={() => applySuggestion(suggestion)}
                      className="text-sm text-accent hover:text-green-400 transition-colors"
                    >
                      Apply this suggestion
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}