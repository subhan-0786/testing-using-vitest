import { useState } from 'react'
import Button from './components/Button'
import Counter from './components/Counter'
import UserForm from './components/UserForm'
import ThemeToggle from './components/ThemeToggle'
import Report from './components/Report'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('buttons')
  const [formData, setFormData] = useState(null)

  const handleFormSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setFormData(data)
    console.log('Form submitted:', data)
  }

  const tabs = [
    { id: 'buttons', label: 'Button Testing', component: 'buttons' },
    { id: 'counter', label: 'Counter Testing', component: 'counter' },
    { id: 'form', label: 'Form Testing', component: 'form' },
    { id: 'theme', label: 'Hook Testing', component: 'theme' },
    { id: 'report', label: '📊 Project Report', component: 'report' }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'buttons':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Button Component Testing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Variants</h3>
                <div className="space-y-2">
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="danger">Danger Button</Button>
                  <Button variant="success">Success Button</Button>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Sizes</h3>
                <div className="space-y-2">
                  <Button size="small">Small Button</Button>
                  <Button size="medium">Medium Button</Button>
                  <Button size="large">Large Button</Button>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">States</h3>
                <div className="space-y-2">
                  <Button>Normal Button</Button>
                  <Button disabled>Disabled Button</Button>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Interactive</h3>
                <div className="space-y-2">
                  <Button onClick={() => alert('Button clicked!')}>
                    Click Me!
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'counter':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Counter Component Testing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Counter />
              <Counter initialValue={10} step={5} maxValue={50} minValue={0} />
            </div>
          </div>
        )
      
      case 'form':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Form Component Testing</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">User Registration Form</h3>
                <UserForm onSubmit={handleFormSubmit} />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Submitted Data</h3>
                {formData ? (
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <pre className="text-sm overflow-auto">
                      {JSON.stringify(formData, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div className="bg-gray-100 p-4 rounded-lg text-gray-500">
                    No form data submitted yet
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      
      case 'theme':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Custom Hook Testing</h2>
            <div className="max-w-md">
              <ThemeToggle />
            </div>
            <div className="text-sm text-gray-600">
              <p>This component demonstrates testing of custom hooks (useLocalStorage).</p>
              <p>The theme preference is persisted in localStorage and can be tested across sessions.</p>
            </div>
          </div>
        )
      
      case 'report':
        return <Report />
      
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              React Testing Demo with Vitest
            </h1>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                Comprehensive Testing Examples
              </div>
              <Button
                onClick={() => setActiveTab('report')}
                variant="success"
                size="small"
                className="shadow-md hover:shadow-lg transition-shadow"
              >
                📊 View Project Report
              </Button>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <nav className="flex space-x-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
        
        <div className="mt-12 p-6 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Testing Instructions
          </h3>
          <div className="text-blue-800 space-y-2">
            <p>• Run tests: <code className="bg-blue-100 px-2 py-1 rounded">npm test</code></p>
            <p>• Run tests once: <code className="bg-blue-100 px-2 py-1 rounded">npm run test:run</code></p>
            <p>• Run tests with UI: <code className="bg-blue-100 px-2 py-1 rounded">npm run test:ui</code></p>
            <p>• Run tests with coverage: <code className="bg-blue-100 px-2 py-1 rounded">npm run test:coverage</code></p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
