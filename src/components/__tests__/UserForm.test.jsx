import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UserForm from '../UserForm'

describe('UserForm Component', () => {
  const mockOnSubmit = vi.fn()
  
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders all form fields', () => {
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    expect(screen.getByTestId('user-form')).toBeInTheDocument()
    expect(screen.getByTestId('first-name-input')).toBeInTheDocument()
    expect(screen.getByTestId('last-name-input')).toBeInTheDocument()
    expect(screen.getByTestId('email-input')).toBeInTheDocument()
    expect(screen.getByTestId('age-input')).toBeInTheDocument()
    expect(screen.getByTestId('terms-checkbox')).toBeInTheDocument()
    expect(screen.getByTestId('submit-button')).toBeInTheDocument()
  })

  it('renders with initial data when provided', () => {
    const initialData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      age: '25',
      agreeToTerms: true
    }
    
    render(<UserForm onSubmit={mockOnSubmit} initialData={initialData} />)
    
    expect(screen.getByTestId('first-name-input')).toHaveValue('John')
    expect(screen.getByTestId('last-name-input')).toHaveValue('Doe')
    expect(screen.getByTestId('email-input')).toHaveValue('john@example.com')
    expect(screen.getByTestId('age-input')).toHaveValue(25)
    expect(screen.getByTestId('terms-checkbox')).toBeChecked()
  })

  it('updates form data when user types', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    const firstNameInput = screen.getByTestId('first-name-input')
    const lastNameInput = screen.getByTestId('last-name-input')
    const emailInput = screen.getByTestId('email-input')
    
    await user.type(firstNameInput, 'Jane')
    await user.type(lastNameInput, 'Smith')
    await user.type(emailInput, 'jane@example.com')
    
    expect(firstNameInput).toHaveValue('Jane')
    expect(lastNameInput).toHaveValue('Smith')
    expect(emailInput).toHaveValue('jane@example.com')
  })

  it('handles checkbox changes', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    const checkbox = screen.getByTestId('terms-checkbox')
    expect(checkbox).not.toBeChecked()
    
    await user.click(checkbox)
    expect(checkbox).toBeChecked()
    
    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })

  it('shows validation errors for required fields', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    const submitButton = screen.getByTestId('submit-button')
    await user.click(submitButton)
    
    expect(screen.getByTestId('first-name-error')).toHaveTextContent('First name is required')
    expect(screen.getByTestId('last-name-error')).toHaveTextContent('Last name is required')
    expect(screen.getByTestId('email-error')).toHaveTextContent('Email is required')
    expect(screen.getByTestId('terms-error')).toHaveTextContent('You must agree to the terms')
  })

  it('shows validation error for invalid email', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    await user.type(screen.getByTestId('first-name-input'), 'John')
    await user.type(screen.getByTestId('last-name-input'), 'Doe')
    await user.click(screen.getByTestId('terms-checkbox'))

    const emailInput = screen.getByTestId('email-input')
    const submitButton = screen.getByTestId('submit-button')
    
    await user.type(emailInput, 'invalid-email')
    await user.click(submitButton)
    
    const emailError = await screen.findByTestId('email-error')
    expect(emailError).toHaveTextContent('Email is invalid')
  })

  it('shows validation error for invalid age', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)

    await user.type(screen.getByTestId('first-name-input'), 'John')
    await user.type(screen.getByTestId('last-name-input'), 'Doe')
    await user.type(screen.getByTestId('email-input'), 'john@example.com')
    await user.click(screen.getByTestId('terms-checkbox'))
    
    const ageInput = screen.getByTestId('age-input')
    const submitButton = screen.getByTestId('submit-button')
    
    await user.type(ageInput, '5')
    await user.click(submitButton)
    
    const ageError = await screen.findByTestId('age-error')
    expect(ageError).toHaveTextContent('Age must be between 13 and 120')
  })

  it('clears errors when user starts typing', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    const submitButton = screen.getByTestId('submit-button')
    await user.click(submitButton)
    
    // Error should be visible
    expect(screen.getByTestId('first-name-error')).toBeInTheDocument()
    
    // Start typing in first name field
    const firstNameInput = screen.getByTestId('first-name-input')
    await user.type(firstNameInput, 'J')
    
    // Error should be cleared
    expect(screen.queryByTestId('first-name-error')).not.toBeInTheDocument()
  })

  it('submits form with valid data', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    // Fill out form
    await user.type(screen.getByTestId('first-name-input'), 'John')
    await user.type(screen.getByTestId('last-name-input'), 'Doe')
    await user.type(screen.getByTestId('email-input'), 'john@example.com')
    await user.type(screen.getByTestId('age-input'), '25')
    await user.click(screen.getByTestId('terms-checkbox'))
    
    // Submit form
    const submitButton = screen.getByTestId('submit-button')
    await user.click(submitButton)
    
    expect(mockOnSubmit).toHaveBeenCalledWith({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      age: '25',
      agreeToTerms: true
    })
  })

  it('shows loading state during submission', async () => {
    const user = userEvent.setup()
    const asyncSubmit = vi.fn(() => new Promise(resolve => setTimeout(resolve, 200)))
    render(<UserForm onSubmit={asyncSubmit} />)
    
    await user.type(screen.getByTestId('first-name-input'), 'John')
    await user.type(screen.getByTestId('last-name-input'), 'Doe')
    await user.type(screen.getByTestId('email-input'), 'john@example.com')
    await user.click(screen.getByTestId('terms-checkbox'))
    
    const submitButton = screen.getByTestId('submit-button')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(submitButton).toBeDisabled()
      expect(submitButton).toHaveTextContent('Submitting...')
    })
  })

  it('resets form after successful submission', async () => {
    const user = userEvent.setup()
    const asyncSubmit = vi.fn(() => new Promise(resolve => setTimeout(resolve, 50)))
    render(<UserForm onSubmit={asyncSubmit} />)
    
    await user.type(screen.getByTestId('first-name-input'), 'John')
    await user.type(screen.getByTestId('last-name-input'), 'Doe')
    await user.type(screen.getByTestId('email-input'), 'john@example.com')
    await user.click(screen.getByTestId('terms-checkbox'))
    
    const submitButton = screen.getByTestId('submit-button')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('first-name-input')).toHaveValue('')
      expect(screen.getByTestId('last-name-input')).toHaveValue('')
      expect(screen.getByTestId('email-input')).toHaveValue('')
      expect(screen.getByTestId('age-input')).toHaveValue(null)
      expect(screen.getByTestId('terms-checkbox')).not.toBeChecked()
    })
  })

  it('handles submission errors gracefully', async () => {
    const mockOnSubmitWithError = vi.fn().mockRejectedValue(new Error('Submission failed'))
    const user = userEvent.setup()
    
    render(<UserForm onSubmit={mockOnSubmitWithError} />)
    
    // Fill out form
    await user.type(screen.getByTestId('first-name-input'), 'John')
    await user.type(screen.getByTestId('last-name-input'), 'Doe')
    await user.type(screen.getByTestId('email-input'), 'john@example.com')
    await user.click(screen.getByTestId('terms-checkbox'))
    
    // Submit form
    const submitButton = screen.getByTestId('submit-button')
    await user.click(submitButton)
    
    // Should handle error without crashing
    await waitFor(() => {
      expect(submitButton).not.toBeDisabled()
      expect(submitButton).toHaveTextContent('Submit')
    })
  })

  it('validates age boundaries correctly', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    await user.type(screen.getByTestId('first-name-input'), 'John')
    await user.type(screen.getByTestId('last-name-input'), 'Doe')
    await user.type(screen.getByTestId('email-input'), 'john@example.com')
    await user.click(screen.getByTestId('terms-checkbox'))

    const ageInput = screen.getByTestId('age-input')
    const submitButton = screen.getByTestId('submit-button')
    
    await user.type(ageInput, '12')
    await user.click(submitButton)
    expect(await screen.findByTestId('age-error')).toHaveTextContent('Age must be between 13 and 120')
    
    await user.clear(ageInput)
    await user.type(ageInput, '121')
    await user.click(submitButton)
    expect(await screen.findByTestId('age-error')).toHaveTextContent('Age must be between 13 and 120')
    
    await user.clear(ageInput)
    await user.type(ageInput, '25')
    await user.click(submitButton)
    expect(screen.queryByTestId('age-error')).not.toBeInTheDocument()
  })

  it('allows form submission without age (optional field)', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    await user.type(screen.getByTestId('first-name-input'), 'John')
    await user.type(screen.getByTestId('last-name-input'), 'Doe')
    await user.type(screen.getByTestId('email-input'), 'john@example.com')
    await user.click(screen.getByTestId('terms-checkbox'))
    
    const submitButton = screen.getByTestId('submit-button')
    await user.click(submitButton)
    
    expect(mockOnSubmit).toHaveBeenCalledWith(expect.objectContaining({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      age: '',
      agreeToTerms: true
    }))
  })

  it('prevents form submission when validation fails', async () => {
    const user = userEvent.setup()
    render(<UserForm onSubmit={mockOnSubmit} />)
    
    // Try to submit empty form
    const submitButton = screen.getByTestId('submit-button')
    await user.click(submitButton)
    
    expect(mockOnSubmit).not.toHaveBeenCalled()
  })
})
