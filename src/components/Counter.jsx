import { useState, useEffect, useCallback } from 'react'
import Button from './Button'

const Counter = ({ initialValue = 0, step = 1, maxValue = 100, minValue = -100 }) => {
  const [count, setCount] = useState(initialValue)
  const [history, setHistory] = useState([initialValue])
  const [isEven, setIsEven] = useState(initialValue % 2 === 0)

  // Update isEven whenever count changes
  useEffect(() => {
    setIsEven(count % 2 === 0)
  }, [count])

  // Add to history whenever count changes, avoiding consecutive duplicates
  useEffect(() => {
    setHistory(prev => (prev.length === 0 || prev[prev.length - 1] !== count) ? [...prev, count] : prev)
  }, [count])

  const increment = useCallback(() => {
    setCount(prev => Math.min(prev + step, maxValue))
  }, [step, maxValue])

  const decrement = useCallback(() => {
    setCount(prev => Math.max(prev - step, minValue))
  }, [step, minValue])

  const reset = useCallback(() => {
    setCount(initialValue)
  }, [initialValue])

  const setToValue = useCallback((value) => {
    const clampedValue = Math.max(minValue, Math.min(value, maxValue))
    setCount(clampedValue)
  }, [minValue, maxValue])

  const isAtMax = count >= maxValue
  const isAtMin = count <= minValue

  return (
    <div className="p-6 bg-white rounded-lg shadow-md" data-testid="counter">
      <h2 className="text-2xl font-bold text-center mb-4">Counter</h2>
      
      <div className="text-center mb-6">
        <div className="text-6xl font-bold text-blue-600 mb-2" data-testid="count-display">
          {count}
        </div>
        <div className="text-sm text-gray-600">
          {isEven ? 'Even' : 'Odd'} number
        </div>
      </div>

      <div className="flex justify-center space-x-2 mb-4">
        <Button
          onClick={decrement}
          disabled={isAtMin}
          variant="secondary"
          data-testid="decrement-button"
        >
          -{step}
        </Button>
        
        <Button
          onClick={increment}
          disabled={isAtMax}
          variant="primary"
          data-testid="increment-button"
        >
          +{step}
        </Button>
      </div>

      <div className="flex justify-center space-x-2 mb-4">
        <Button
          onClick={reset}
          variant="danger"
          size="small"
          data-testid="reset-button"
        >
          Reset
        </Button>
        
        <Button
          onClick={() => setToValue(0)}
          variant="success"
          size="small"
          data-testid="set-zero-button"
        >
          Set to 0
        </Button>
      </div>

      <div className="text-center text-sm text-gray-600">
        <div>Min: {minValue} | Max: {maxValue}</div>
        <div>Step: {step}</div>
      </div>

      {history.length > 1 && (
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">History (last 5):</h3>
          <div className="flex space-x-1 justify-center">
            {history.slice(-5).map((value, index) => (
              <div
                key={index}
                className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-xs"
                data-testid={`history-item-${index}`}
              >
                {value}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Counter
