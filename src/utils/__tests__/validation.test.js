import { describe, it, expect } from 'vitest'
import { 
  isValidEmail, 
  validatePassword, 
  isValidAge, 
  isValidName, 
  isValidPhoneNumber,
  validateForm 
} from '../validation'

describe('Validation Utilities', () => {
  describe('isValidEmail', () => {
    it('returns true for valid email addresses', () => {
      expect(isValidEmail('test@example.com')).toBe(true)
      expect(isValidEmail('user.name@domain.co.uk')).toBe(true)
      expect(isValidEmail('user+tag@example.org')).toBe(true)
      expect(isValidEmail('123@numbers.com')).toBe(true)
    })

    it('returns false for invalid email addresses', () => {
      expect(isValidEmail('')).toBe(false)
      expect(isValidEmail('invalid-email')).toBe(false)
      expect(isValidEmail('@example.com')).toBe(false)
      expect(isValidEmail('user@')).toBe(false)
      expect(isValidEmail('user@.com')).toBe(false)
      expect(isValidEmail('user..name@example.com')).toBe(false)
    })

    it('handles edge cases', () => {
      expect(isValidEmail(null)).toBe(false)
      expect(isValidEmail(undefined)).toBe(false)
      expect(isValidEmail(123)).toBe(false)
      expect(isValidEmail('  test@example.com  ')).toBe(true) // trims whitespace
    })
  })

  describe('validatePassword', () => {
    it('returns error for empty password', () => {
      const result = validatePassword('')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password is required')
    })

    it('returns error for null/undefined password', () => {
      expect(validatePassword(null).isValid).toBe(false)
      expect(validatePassword(undefined).isValid).toBe(false)
    })

    it('returns error for password too short', () => {
      const result = validatePassword('short')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must be at least 8 characters long')
    })

    it('returns error for password without uppercase', () => {
      const result = validatePassword('lowercase123!')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must contain at least one uppercase letter')
    })

    it('returns error for password without lowercase', () => {
      const result = validatePassword('UPPERCASE123!')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must contain at least one lowercase letter')
    })

    it('returns error for password without number', () => {
      const result = validatePassword('NoNumbers!')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must contain at least one number')
    })

    it('returns error for password without special character', () => {
      const result = validatePassword('NoSpecialChar123')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must contain at least one special character')
    })

    it('returns valid for strong password', () => {
      const result = validatePassword('StrongPass123!')
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('returns multiple errors for weak password', () => {
      const result = validatePassword('weak')
      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(4) // length, uppercase, number, special char
    })
  })

  describe('isValidAge', () => {
    it('returns true for valid ages', () => {
      expect(isValidAge(13)).toBe(true)
      expect(isValidAge(25)).toBe(true)
      expect(isValidAge(120)).toBe(true)
      expect(isValidAge('25')).toBe(true) // string numbers
    })

    it('returns false for invalid ages', () => {
      expect(isValidAge(12)).toBe(false) // below minimum
      expect(isValidAge(121)).toBe(false) // above maximum
      expect(isValidAge(-5)).toBe(false) // negative
      expect(isValidAge(0)).toBe(false) // zero
    })

    it('handles edge cases', () => {
      expect(isValidAge(null)).toBe(false)
      expect(isValidAge(undefined)).toBe(false)
      expect(isValidAge('invalid')).toBe(false)
      expect(isValidAge(25.5)).toBe(false) // decimals
    })

    it('respects custom min/max values', () => {
      expect(isValidAge(18, 18, 65)).toBe(true)
      expect(isValidAge(16, 18, 65)).toBe(false)
      expect(isValidAge(70, 18, 65)).toBe(false)
    })
  })

  describe('isValidName', () => {
    it('returns true for valid names', () => {
      expect(isValidName('John')).toBe(true)
      expect(isValidName('Mary Jane')).toBe(true)
      expect(isValidName('O\'Connor')).toBe(true)
      expect(isValidName('Jean-Pierre')).toBe(true)
      expect(isValidName('  John  ')).toBe(true) // trims whitespace
    })

    it('returns false for invalid names', () => {
      expect(isValidName('')).toBe(false)
      expect(isValidName('J')).toBe(false) // too short
      expect(isValidName('John123')).toBe(false) // contains numbers
      expect(isValidName('John@Doe')).toBe(false) // contains special chars
      expect(isValidName('John.Doe')).toBe(false) // contains dots
    })

    it('handles edge cases', () => {
      expect(isValidName(null)).toBe(false)
      expect(isValidName(undefined)).toBe(false)
      expect(isValidName(123)).toBe(false)
    })
  })

  describe('isValidPhoneNumber', () => {
    it('returns true for valid phone numbers', () => {
      expect(isValidPhoneNumber('1234567')).toBe(true) // 7 digits
      expect(isValidPhoneNumber('123456789012345')).toBe(true) // 15 digits
      expect(isValidPhoneNumber('(123) 456-7890')).toBe(true) // with formatting
      expect(isValidPhoneNumber('+1-234-567-8900')).toBe(true) // with country code
    })

    it('returns false for invalid phone numbers', () => {
      expect(isValidPhoneNumber('123456')).toBe(false) // too short
      expect(isValidPhoneNumber('1234567890123456')).toBe(false) // too long
      expect(isValidPhoneNumber('')).toBe(false)
    })

    it('handles edge cases', () => {
      expect(isValidPhoneNumber(null)).toBe(false)
      expect(isValidPhoneNumber(undefined)).toBe(false)
      expect(isValidPhoneNumber(1234567)).toBe(false) // numbers
    })
  })

  describe('validateForm', () => {
    it('returns valid for complete form data', () => {
      const formData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: '25'
      }
      
      const rules = {
        name: { required: true },
        email: { required: true, validator: (value) => isValidEmail(value) ? true : 'Invalid email' },
        age: { required: false }
      }
      
      const result = validateForm(formData, rules)
      expect(result.isValid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it('returns errors for missing required fields', () => {
      const formData = {
        name: '',
        email: 'john@example.com'
      }
      
      const rules = {
        name: { required: 'Name is required' },
        email: { required: true }
      }
      
      const result = validateForm(formData, rules)
      expect(result.isValid).toBe(false)
      expect(result.errors.name).toBe('Name is required')
      // Email is provided, so there should be no email error
      expect(result.errors.email).toBeUndefined()
    })

    it('returns errors for failed validation', () => {
      const formData = {
        email: 'invalid-email'
      }
      
      const rules = {
        email: { 
          required: true, 
          validator: (value) => isValidEmail(value) ? true : 'Invalid email format' 
        }
      }
      
      const result = validateForm(formData, rules)
      expect(result.isValid).toBe(false)
      expect(result.errors.email).toBe('Invalid email format')
    })

    it('handles empty rules object', () => {
      const formData = { name: 'John' }
      const rules = {}
      
      const result = validateForm(formData, rules)
      expect(result.isValid).toBe(true)
      expect(result.errors).toEqual({})
    })

    it('handles form data with null/undefined values', () => {
      const formData = {
        name: null,
        email: undefined,
        age: ''
      }
      
      const rules = {
        name: { required: true },
        email: { required: true },
        age: { required: false }
      }
      
      const result = validateForm(formData, rules)
      expect(result.isValid).toBe(false)
      expect(result.errors.name).toBe('name is required')
      expect(result.errors.email).toBe('email is required')
    })

    it('combines multiple validation errors', () => {
      const formData = {
        name: '',
        email: 'invalid',
        age: '5'
      }
      
      const rules = {
        name: { required: true },
        email: { 
          required: true, 
          validator: (value) => isValidEmail(value) ? true : 'Invalid email' 
        },
        age: { 
          required: false, 
          validator: (value) => isValidAge(value) ? true : 'Invalid age' 
        }
      }
      
      const result = validateForm(formData, rules)
      expect(result.isValid).toBe(false)
      expect(Object.keys(result.errors)).toHaveLength(3)
      expect(result.errors.name).toBe('name is required')
      expect(result.errors.email).toBe('Invalid email')
      expect(result.errors.age).toBe('Invalid age')
    })
  })
})
