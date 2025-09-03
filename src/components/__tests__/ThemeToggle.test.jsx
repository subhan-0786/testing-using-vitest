import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ThemeToggle from '../ThemeToggle'

// Stub localStorage between tests
beforeEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('ThemeToggle Component (integration)', () => {
  it('renders with default light theme', () => {
    render(<ThemeToggle />)
    expect(screen.getByTestId('current-theme')).toHaveTextContent('light')
  })

  it('toggles theme and updates UI/count', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    const toggleBtn = screen.getByTestId('toggle-button')
    const count = screen.getByTestId('toggle-count')

    await user.click(toggleBtn)
    expect(screen.getByTestId('current-theme')).toHaveTextContent('dark')
    expect(count).toHaveTextContent('1')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('resets to light theme', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(screen.getByTestId('toggle-button'))
    expect(screen.getByTestId('current-theme')).toHaveTextContent('dark')

    await user.click(screen.getByTestId('reset-theme-button'))
    expect(screen.getByTestId('current-theme')).toHaveTextContent('light')
    expect(screen.getByTestId('toggle-count')).toHaveTextContent('0')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
