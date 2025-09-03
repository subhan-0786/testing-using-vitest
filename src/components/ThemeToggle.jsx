import { useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import Button from './Button'

const ThemeToggle = () => {
  const [theme, setTheme] = useLocalStorage('theme', 'light')
  const [toggleCount, setToggleCount] = useState(0)

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    setToggleCount(prev => prev + 1)
    
    // Apply theme to document
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  const resetTheme = () => {
    setTheme('light')
    setToggleCount(0)
    document.documentElement.classList.remove('dark')
  }

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md transition-colors" data-testid="theme-toggle">
      <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
        Theme Toggle
      </h3>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Current Theme:</span>
          <span 
            className="font-medium text-gray-900 dark:text-white"
            data-testid="current-theme"
          >
            {theme}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">Toggle Count:</span>
          <span 
            className="font-medium text-gray-900 dark:text-white"
            data-testid="toggle-count"
          >
            {toggleCount}
          </span>
        </div>
        
        <div className="flex space-x-2">
          <Button
            onClick={toggleTheme}
            variant="primary"
            className="flex-1"
            data-testid="toggle-button"
          >
            Toggle to {theme === 'light' ? 'Dark' : 'Light'}
          </Button>
          
          <Button
            onClick={resetTheme}
            variant="secondary"
            size="small"
            data-testid="reset-theme-button"
          >
            Reset
          </Button>
        </div>
        
        <div className="text-xs text-gray-500 dark:text-gray-400">
          Theme preference is saved in localStorage
        </div>
      </div>
    </div>
  )
}

export default ThemeToggle
