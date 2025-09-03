import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from '../Button'

describe('Button Component', () => {
  it('renders with default props', () => {
    render(<Button>Click me</Button>)
    
    const button = screen.getByTestId('button')
    expect(button).toBeInTheDocument()
    expect(button).toHaveTextContent('Click me')
    expect(button).not.toBeDisabled()
  })

  it('renders with custom text', () => {
    render(<Button>Custom Button Text</Button>)
    
    const button = screen.getByTestId('button')
    expect(button).toHaveTextContent('Custom Button Text')
  })

  it('applies primary variant by default', () => {
    render(<Button>Primary Button</Button>)
    
    const button = screen.getByTestId('button')
    expect(button).toHaveClass('bg-blue-600')
  })

  it('applies different variants correctly', () => {
    const { rerender } = render(<Button variant="secondary">Secondary</Button>)
    expect(screen.getByTestId('button')).toHaveClass('bg-gray-600')
    
    rerender(<Button variant="danger">Danger</Button>)
    expect(screen.getByTestId('button')).toHaveClass('bg-red-600')
    
    rerender(<Button variant="success">Success</Button>)
    expect(screen.getByTestId('button')).toHaveClass('bg-green-600')
  })

  it('applies different sizes correctly', () => {
    const { rerender } = render(<Button size="small">Small</Button>)
    expect(screen.getByTestId('button')).toHaveClass('px-3', 'py-1', 'text-sm')
    
    rerender(<Button size="medium">Medium</Button>)
    expect(screen.getByTestId('button')).toHaveClass('px-4', 'py-2')
    
    rerender(<Button size="large">Large</Button>)
    expect(screen.getByTestId('button')).toHaveClass('px-6', 'py-3', 'text-lg')
  })

  it('applies disabled state correctly', () => {
    render(<Button disabled>Disabled Button</Button>)
    
    const button = screen.getByTestId('button')
    expect(button).toBeDisabled()
    expect(button).toHaveClass('opacity-50', 'cursor-not-allowed')
  })

  it('applies custom className', () => {
    render(<Button className="custom-class">Custom Class</Button>)
    
    const button = screen.getByTestId('button')
    expect(button).toHaveClass('custom-class')
  })

  it('calls onClick handler when clicked', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Clickable Button</Button>)
    
    const button = screen.getByTestId('button')
    fireEvent.click(button)
    
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick} disabled>Disabled Button</Button>)
    
    const button = screen.getByTestId('button')
    fireEvent.click(button)
    
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('tracks click count internally', () => {
    render(<Button>Click Counter</Button>)
    
    const button = screen.getByTestId('button')
    
    // Initial click count should be 0
    expect(button).toHaveAttribute('data-click-count', '0')
    
    // Click the button
    fireEvent.click(button)
    expect(button).toHaveAttribute('data-click-count', '1')
    
    // Click again
    fireEvent.click(button)
    expect(button).toHaveAttribute('data-click-count', '2')
  })

  it('passes event object to onClick handler', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Event Test</Button>)
    
    const button = screen.getByTestId('button')
    fireEvent.click(button)
    
    expect(handleClick).toHaveBeenCalledWith(expect.any(Object))
  })

  it('combines multiple props correctly', () => {
    render(
      <Button 
        variant="danger" 
        size="large" 
        disabled 
        className="extra-class"
      >
        Complex Button
      </Button>
    )
    
    const button = screen.getByTestId('button')
    expect(button).toHaveClass('bg-red-600', 'px-6', 'py-3', 'text-lg', 'opacity-50', 'extra-class')
    expect(button).toBeDisabled()
  })

  it('handles undefined onClick gracefully', () => {
    render(<Button>No onClick</Button>)
    
    const button = screen.getByTestId('button')
    expect(() => fireEvent.click(button)).not.toThrow()
  })

  it('maintains click count across re-renders', () => {
    const { rerender } = render(<Button>Persistent Count</Button>)
    
    const button = screen.getByTestId('button')
    fireEvent.click(button)
    expect(button).toHaveAttribute('data-click-count', '1')
    
    // Re-render with same props
    rerender(<Button>Persistent Count</Button>)
    expect(button).toHaveAttribute('data-click-count', '1')
  })
})
