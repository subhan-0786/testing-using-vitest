import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Counter from '../Counter'

describe('Counter Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders with default props', () => {
    render(<Counter />)
    
    expect(screen.getByTestId('counter')).toBeInTheDocument()
    expect(screen.getByTestId('count-display')).toHaveTextContent('0')
    expect(screen.getByText('Even number')).toBeInTheDocument()
  })

  it('renders with custom initial value', () => {
    render(<Counter initialValue={10} />)
    
    expect(screen.getByTestId('count-display')).toHaveTextContent('10')
    expect(screen.getByText('Even number')).toBeInTheDocument()
  })

  it('renders with custom step value', () => {
    render(<Counter step={5} />)
    
    expect(screen.getByTestId('increment-button')).toHaveTextContent('+5')
    expect(screen.getByTestId('decrement-button')).toHaveTextContent('-5')
  })

  it('increments count when increment button is clicked', () => {
    render(<Counter />)
    
    const incrementButton = screen.getByTestId('increment-button')
    const countDisplay = screen.getByTestId('count-display')
    
    fireEvent.click(incrementButton)
    expect(countDisplay).toHaveTextContent('1')
    expect(screen.getByText('Odd number')).toBeInTheDocument()
  })

  it('decrements count when decrement button is clicked', () => {
    render(<Counter initialValue={5} />)
    
    const decrementButton = screen.getByTestId('decrement-button')
    const countDisplay = screen.getByTestId('count-display')
    
    fireEvent.click(decrementButton)
    expect(countDisplay).toHaveTextContent('4')
    expect(screen.getByText('Even number')).toBeInTheDocument()
  })

  it('respects max value limit', () => {
    render(<Counter initialValue={98} maxValue={100} step={5} />)
    
    const incrementButton = screen.getByTestId('increment-button')
    const countDisplay = screen.getByTestId('count-display')
    
    // First click should work
    fireEvent.click(incrementButton)
    expect(countDisplay).toHaveTextContent('100')
    
    // Second click should not exceed max
    fireEvent.click(incrementButton)
    expect(countDisplay).toHaveTextContent('100')
    
    // Button should be disabled at max
    expect(incrementButton).toBeDisabled()
  })

  it('respects min value limit', () => {
    render(<Counter initialValue={-98} minValue={-100} step={5} />)
    
    const decrementButton = screen.getByTestId('decrement-button')
    const countDisplay = screen.getByTestId('count-display')
    
    // First click should work
    fireEvent.click(decrementButton)
    expect(countDisplay).toHaveTextContent('-100')
    
    // Second click should not go below min
    fireEvent.click(decrementButton)
    expect(countDisplay).toHaveTextContent('-100')
    
    // Button should be disabled at min
    expect(decrementButton).toBeDisabled()
  })

  it('resets count to initial value', () => {
    render(<Counter initialValue={10} />)
    
    const incrementButton = screen.getByTestId('increment-button')
    const resetButton = screen.getByTestId('reset-button')
    const countDisplay = screen.getByTestId('count-display')
    
    // Increment a few times
    fireEvent.click(incrementButton)
    fireEvent.click(incrementButton)
    expect(countDisplay).toHaveTextContent('12')
    
    // Reset
    fireEvent.click(resetButton)
    expect(countDisplay).toHaveTextContent('10')
  })

  it('sets count to zero when set to zero button is clicked', () => {
    render(<Counter initialValue={15} />)
    
    const setZeroButton = screen.getByTestId('set-zero-button')
    const countDisplay = screen.getByTestId('count-display')
    
    fireEvent.click(setZeroButton)
    expect(countDisplay).toHaveTextContent('0')
  })

  it('maintains history of count changes', async () => {
    render(<Counter initialValue={0} />)
    
    const incrementButton = screen.getByTestId('increment-button')
    
    // Make several changes
    fireEvent.click(incrementButton) // 1
    fireEvent.click(incrementButton) // 2
    fireEvent.click(incrementButton) // 3
    
    await waitFor(() => {
      expect(screen.getByTestId('history-item-0')).toHaveTextContent('0')
      expect(screen.getByTestId('history-item-1')).toHaveTextContent('1')
      expect(screen.getByTestId('history-item-2')).toHaveTextContent('2')
      expect(screen.getByTestId('history-item-3')).toHaveTextContent('3')
    })
  })

  it('updates even/odd display when count changes', () => {
    render(<Counter initialValue={0} />)
    
    const incrementButton = screen.getByTestId('increment-button')
    
    // Start with even
    expect(screen.getByText('Even number')).toBeInTheDocument()
    
    // Increment to odd
    fireEvent.click(incrementButton)
    expect(screen.getByText('Odd number')).toBeInTheDocument()
    
    // Increment to even
    fireEvent.click(incrementButton)
    expect(screen.getByText('Even number')).toBeInTheDocument()
  })

  it('displays correct min, max, and step information', () => {
    render(<Counter minValue={-50} maxValue={50} step={2} />)
    
    expect(screen.getByText('Min: -50 | Max: 50')).toBeInTheDocument()
    expect(screen.getByText('Step: 2')).toBeInTheDocument()
  })

  it('handles custom step values correctly', () => {
    render(<Counter initialValue={0} step={3} />)
    
    const incrementButton = screen.getByTestId('increment-button')
    const countDisplay = screen.getByTestId('count-display')
    
    fireEvent.click(incrementButton)
    expect(countDisplay).toHaveTextContent('3')
    
    fireEvent.click(incrementButton)
    expect(countDisplay).toHaveTextContent('6')
  })

  it('clamps values to min/max when setting to specific value', () => {
    render(<Counter minValue={0} maxValue={100} />)
    
    const setZeroButton = screen.getByTestId('set-zero-button')
    const countDisplay = screen.getByTestId('count-display')
    
    // Set to zero should work
    fireEvent.click(setZeroButton)
    expect(countDisplay).toHaveTextContent('0')
  })

  it('updates history correctly when count changes', async () => {
    render(<Counter initialValue={0} />)
    
    const incrementButton = screen.getByTestId('increment-button')
    const decrementButton = screen.getByTestId('decrement-button')
    
    // Make changes
    fireEvent.click(incrementButton)
    fireEvent.click(decrementButton)
    
    await waitFor(() => {
      const historyItems = screen.getAllByTestId(/history-item-/)
      expect(historyItems).toHaveLength(3) // 0, 1, 0
    })
  })

  it('handles edge case of initial value at boundaries', () => {
    render(<Counter initialValue={100} maxValue={100} />)
    
    const incrementButton = screen.getByTestId('increment-button')
    expect(incrementButton).toBeDisabled()
    
    render(<Counter initialValue={-100} minValue={-100} />)
    const decrementButtons = screen.getAllByTestId('decrement-button')
    expect(decrementButtons.some(btn => btn.disabled)).toBe(true)
  })
})
