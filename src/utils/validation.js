// Email validation utility
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false
  
  const trimmed = email.trim()
  // Basic pattern first
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(trimmed)) return false

  // Additional checks: no consecutive dots and no starting/ending dot in local or domain
  const [local, domain] = trimmed.split('@')
  if (local.includes('..') || domain.includes('..')) return false
  if (local.startsWith('.') || local.endsWith('.')) return false
  if (domain.startsWith('.') || domain.endsWith('.')) return false

  return true
}

// Password validation utility
export const validatePassword = (password) => {
  if (!password || typeof password !== 'string') {
    return {
      isValid: false,
      errors: ['Password is required']
    }
  }

  const errors = []
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number')
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

// Age validation utility
export const isValidAge = (age, minAge = 13, maxAge = 120) => {
  const numAge = Number(age)
  
  if (isNaN(numAge) || !Number.isInteger(numAge)) {
    return false
  }
  
  return numAge >= minAge && numAge <= maxAge
}

// Name validation utility
export const isValidName = (name) => {
  if (!name || typeof name !== 'string') return false
  
  const trimmedName = name.trim()
  
  if (trimmedName.length < 2) return false
  
  // Check if name contains only letters, spaces, hyphens, and apostrophes
  const nameRegex = /^[a-zA-Z\s\-']+$/
  return nameRegex.test(trimmedName)
}

// Phone number validation utility
export const isValidPhoneNumber = (phone) => {
  if (!phone || typeof phone !== 'string') return false
  
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, '')
  
  // Check if it's a valid length (7-15 digits)
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return false
  }
  
  return true
}

// Form validation utility
export const validateForm = (formData, rules) => {
  const errors = {}
  
  Object.keys(rules).forEach(fieldName => {
    const fieldValue = formData[fieldName]
    const fieldRules = rules[fieldName]
    
    if (fieldRules.required && (!fieldValue || fieldValue.toString().trim() === '')) {
      errors[fieldName] = fieldRules.required === true ? `${fieldName} is required` : fieldRules.required
    }
    
    if (fieldValue && fieldRules.validator) {
      const validationResult = fieldRules.validator(fieldValue)
      if (validationResult !== true) {
        errors[fieldName] = validationResult
      }
    }
  })
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}
