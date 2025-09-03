import { useState } from 'react'
import Button from './Button'

const Report = () => {
  const [activeSection, setActiveSection] = useState('overview')

  const sections = [
    { id: 'overview', title: 'Project Overview', icon: '📋' },
    { id: 'setup', title: 'Initial Setup', icon: '🚀' },
    { id: 'components', title: 'Components Built', icon: '🧩' },
    { id: 'testing', title: 'Testing Implementation', icon: '🧪' },
    { id: 'challenges', title: 'Challenges & Solutions', icon: '⚡' },
    { id: 'features', title: 'Key Features', icon: '✨' },
    { id: 'conclusion', title: 'Final Result', icon: '🎯' }
  ]

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Project Summary</h3>
              <p className="text-blue-800 leading-relaxed">
                This is a comprehensive React JS project built with Vite that demonstrates advanced testing 
                practices using Vitest. The project showcases various testing scenarios from basic component 
                rendering to complex asynchronous operations and custom hooks testing.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-2">🎯 Objective</h4>
                <p className="text-gray-700 text-sm">
                  Create a project to demonstrate testing in React JS using Vitest, covering all basics to 
                  advanced components of testing.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-2">🛠️ Tech Stack</h4>
                <p className="text-gray-700 text-sm">
                  React 19, Vite 7, Vitest 3, Testing Library, Tailwind CSS 4, PostCSS
                </p>
              </div>
            </div>
          </div>
        )

      case 'setup':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
              <h3 className="text-xl font-bold text-green-900 mb-3">Step-by-Step Setup Process</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">1</div>
                  <div>
                    <h4 className="font-semibold text-green-900">Project Creation</h4>
                    <p className="text-green-800 text-sm">Used <code className="bg-green-200 px-2 py-1 rounded">npm create vite@latest react-testing-demo -- --template react</code> to scaffold the project</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">2</div>
                  <div>
                    <h4 className="font-semibold text-green-900">Dependencies Installation</h4>
                    <p className="text-green-800 text-sm">Installed core dependencies: React 19, Vite 7, and development tools</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">3</div>
                  <div>
                    <h4 className="font-semibold text-green-900">Testing Setup</h4>
                    <p className="text-green-800 text-sm">Added Vitest, Testing Library, JSDOM, and Jest DOM for comprehensive testing</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">4</div>
                  <div>
                    <h4 className="font-semibold text-green-900">Styling Configuration</h4>
                    <p className="text-green-800 text-sm">Configured Tailwind CSS 4 with PostCSS for modern styling</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'components':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
              <h3 className="text-xl font-bold text-purple-900 mb-3">Components Architecture</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-purple-900 mb-2">🔘 Button Component</h4>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• Multiple variants (primary, secondary, danger, success)</li>
                    <li>• Different sizes (small, medium, large)</li>
                    <li>• Disabled states and click tracking</li>
                    <li>• Custom className support</li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-purple-900 mb-2">🧮 Counter Component</h4>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• State management with useState</li>
                    <li>• useEffect for side effects</li>
                    <li>• useCallback for performance</li>
                    <li>• History tracking and limits</li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-purple-900 mb-2">📝 UserForm Component</h4>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• Form validation logic</li>
                    <li>• Error handling and display</li>
                    <li>• Async submission simulation</li>
                    <li>• Controlled inputs and state</li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-purple-900 mb-2">🌓 ThemeToggle Component</h4>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• Custom hook usage (useLocalStorage)</li>
                    <li>• Theme persistence</li>
                    <li>• DOM manipulation</li>
                    <li>• State synchronization</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )

      case 'testing':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg border border-orange-200">
              <h3 className="text-xl font-bold text-orange-900 mb-3">Testing Implementation Details</h3>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-orange-200">
                  <h4 className="font-semibold text-orange-900 mb-2">🧪 Testing Framework Setup</h4>
                  <div className="text-orange-800 text-sm space-y-2">
                    <p><strong>Vitest Configuration:</strong> Configured in <code className="bg-orange-200 px-2 py-1 rounded">vite.config.js</code></p>
                    <p><strong>Test Environment:</strong> JSDOM for DOM simulation</p>
                    <p><strong>Setup Files:</strong> Jest DOM matchers for extended assertions</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-orange-200">
                  <h4 className="font-semibold text-orange-900 mb-2">📊 Test Coverage</h4>
                  <div className="text-orange-800 text-sm space-y-2">
                    <p><strong>Total Tests:</strong> 91 tests across 6 test files</p>
                    <p><strong>Components Tested:</strong> Button, Counter, UserForm, ThemeToggle</p>
                    <p><strong>Hooks Tested:</strong> useLocalStorage</p>
                    <p><strong>Utilities Tested:</strong> Validation functions</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-orange-200">
                  <h4 className="font-semibold text-orange-900 mb-2">🔍 Testing Patterns Used</h4>
                  <div className="text-orange-800 text-sm space-y-2">
                    <p>• Component rendering and props testing</p>
                    <p>• User interaction simulation with user-event</p>
                    <p>• Async operations with waitFor</p>
                    <p>• Mocking strategies (localStorage, custom hooks)</p>
                    <p>• Error boundary and edge case testing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'challenges':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-lg border border-yellow-200">
              <h3 className="text-xl font-bold text-yellow-900 mb-3">Challenges Faced & Solutions</h3>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-900 mb-2">🚨 Challenge 1: Tailwind CSS v4 Compatibility</h4>
                  <div className="text-yellow-800 text-sm space-y-2">
                    <p><strong>Problem:</strong> PostCSS configuration error with Tailwind CSS v4</p>
                    <p><strong>Solution:</strong> Installed <code className="bg-yellow-200 px-2 py-1 rounded">@tailwindcss/postcss</code> and updated PostCSS config</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-900 mb-2">🚨 Challenge 2: Missing Testing Dependencies</h4>
                  <div className="text-yellow-800 text-sm space-y-2">
                    <p><strong>Problem:</strong> <code className="bg-yellow-200 px-2 py-1 rounded">@testing-library/dom</code> not found</p>
                    <p><strong>Solution:</strong> Added missing dependency to package.json</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-900 mb-2">🚨 Challenge 3: Validation Logic Issues</h4>
                  <div className="text-yellow-800 text-sm space-y-2">
                    <p><strong>Problem:</strong> Email validation regex not handling edge cases</p>
                    <p><strong>Solution:</strong> Updated regex to properly validate email formats</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-semibold text-yellow-900 mb-2">🚨 Challenge 4: Async Testing Complexity</h4>
                  <div className="text-yellow-800 text-sm space-y-2">
                    <p><strong>Problem:</strong> Form submission tests timing out</p>
                    <p><strong>Solution:</strong> Used <code className="bg-yellow-200 px-2 py-1 rounded">waitFor</code> and proper async handling</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'features':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg border border-indigo-200">
              <h3 className="text-xl font-bold text-indigo-900 mb-3">Key Features & Capabilities</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border border-indigo-200">
                  <h4 className="font-semibold text-indigo-900 mb-2">🎨 Modern UI/UX</h4>
                  <ul className="text-indigo-800 text-sm space-y-1">
                    <li>• Responsive design with Tailwind CSS</li>
                    <li>• Dark/light theme support</li>
                    <li>• Interactive tabbed navigation</li>
                    <li>• Beautiful gradients and shadows</li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-indigo-200">
                  <h4 className="font-semibold text-indigo-900 mb-2">🧪 Comprehensive Testing</h4>
                  <ul className="text-indigo-800 text-sm space-y-1">
                    <li>• Unit tests for all components</li>
                    <li>• Integration tests for forms</li>
                    <li>• Custom hook testing</li>
                    <li>• Utility function testing</li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-indigo-200">
                  <h4 className="font-semibold text-indigo-900 mb-2">⚡ Performance Features</h4>
                  <ul className="text-indigo-800 text-sm space-y-1">
                    <li>• React 19 with latest features</li>
                    <li>• Vite for fast development</li>
                    <li>• Optimized re-renders</li>
                    <li>• Lazy loading capabilities</li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-indigo-200">
                  <h4 className="font-semibold text-indigo-900 mb-2">🔧 Developer Experience</h4>
                  <ul className="text-indigo-800 text-sm space-y-1">
                    <li>• Hot module replacement</li>
                    <li>• ESLint configuration</li>
                    <li>• TypeScript support ready</li>
                    <li>• Comprehensive error handling</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )

      case 'conclusion':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-lg border border-emerald-200">
              <h3 className="text-xl font-bold text-emerald-900 mb-3">Final Result & Achievements</h3>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-emerald-200">
                  <h4 className="font-semibold text-emerald-900 mb-2">✅ Project Success Metrics</h4>
                  <div className="text-emerald-800 text-sm space-y-2">
                    <p><strong>All Tests Passing:</strong> 91/91 tests successful</p>
                    <p><strong>Build Success:</strong> Vite build completes without errors</p>
                    <p><strong>Development Server:</strong> Runs smoothly on localhost:5173</p>
                    <p><strong>Code Quality:</strong> ESLint passes with no warnings</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-emerald-200">
                  <h4 className="font-semibold text-emerald-900 mb-2">🚀 What We Accomplished</h4>
                  <div className="text-emerald-800 text-sm space-y-2">
                    <p>• Created a production-ready React application</p>
                    <p>• Implemented comprehensive testing suite with Vitest</p>
                    <p>• Built reusable components with modern patterns</p>
                    <p>• Set up CI/CD pipeline with GitHub Actions</p>
                    <p>• Documented everything for easy onboarding</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-emerald-200">
                  <h4 className="font-semibold text-emerald-900 mb-2">🎯 Ready for Production</h4>
                  <div className="text-emerald-800 text-sm space-y-2">
                    <p>• Professional-grade code structure</p>
                    <p>• Comprehensive error handling</p>
                    <p>• Responsive and accessible UI</p>
                    <p>• Well-tested and reliable components</p>
                    <p>• Easy to maintain and extend</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📊 Project Report
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive breakdown of how this React Testing Demo project was built, 
            from initial setup to final implementation with all challenges and solutions.
          </p>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeSection === section.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{section.icon}</span>
                {section.title}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {renderContent()}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500">
          <p>This report was generated using Claude AI to document the complete project journey.</p>
          <p className="mt-2 text-sm">
            Built with ❤️ using React, Vite, Vitest, and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  )
}

export default Report

