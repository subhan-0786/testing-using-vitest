import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useLocalStorage from '../../hooks/useLocalStorage'

// Mock localStorage
const localStorageMock = (() => {
  let store = {}
  
  return {
    getItem: vi.fn((key) => store[key] ?? null),
    setItem: vi.fn((key, value) => {
      store[key] = value.toString()
    }),
    removeItem: vi.fn((key) => {
      delete store[key]
    }),
    clear: vi.fn(() => {
      store = {}
    }),
    get length() {
      return Object.keys(store).length
    },
    key: vi.fn((index) => Object.keys(store)[index] || null)
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

describe('useLocalStorage Hook', () => {
  beforeEach(() => {
    localStorageMock.clear()
    // reset mocks
    localStorageMock.getItem.mockReset()
    localStorageMock.setItem.mockReset()
    localStorageMock.removeItem.mockReset()
    localStorageMock.clear.mockReset()
    // default behavior: return value from internal store
    localStorageMock.getItem.mockImplementation((key) => {
      return localStorageMock.length ? JSON.stringify(JSON.parse(localStorageMock[key] ?? 'null')) : null
    })
    vi.clearAllMocks()
  })

  afterEach(() => {
    localStorageMock.clear()
  })

  it('returns initial value when localStorage is empty', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const { result } = renderHook(() => {
      const [value] = useLocalStorage('test-key', 'default-value')
      return value
    })
    
    expect(result.current).toBe('default-value')
  })

  it('returns stored value from localStorage', () => {
    localStorageMock.getItem.mockReturnValueOnce('"stored-value"')
    
    const { result } = renderHook(() => {
      const [value] = useLocalStorage('test-key', 'default-value')
      return value
    })
    
    expect(result.current).toBe('stored-value')
  })

  it('updates localStorage when value changes', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', 'initial')
      return { value, setValue }
    })
    
    act(() => {
      result.current.setValue('new-value')
    })
    
    expect(result.current.value).toBe('new-value')
    expect(localStorageMock.setItem).toHaveBeenCalledWith('test-key', '"new-value"')
  })

  it('handles function updates correctly', () => {
    localStorageMock.getItem.mockReturnValueOnce('5')
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', 5)
      return { value, setValue }
    })
    
    act(() => {
      result.current.setValue(prev => prev + 3)
    })
    
    expect(result.current.value).toBe(8)
    expect(localStorageMock.setItem).toHaveBeenCalledWith('test-key', '8')
  })

  it('handles complex objects correctly', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const complexObject = { name: 'John', age: 30, hobbies: ['reading', 'gaming'] }
    
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', complexObject)
      return { value, setValue }
    })
    
    expect(result.current.value).toEqual(complexObject)
    
    const newObject = { ...complexObject, age: 31 }
    act(() => {
      result.current.setValue(newObject)
    })
    
    expect(result.current.value).toEqual(newObject)
    expect(localStorageMock.setItem).toHaveBeenCalledWith('test-key', JSON.stringify(newObject))
  })

  it('handles null values correctly', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', null)
      return { value, setValue }
    })
    
    expect(result.current.value).toBe(null)
    
    act(() => {
      result.current.setValue('not-null')
    })
    
    expect(result.current.value).toBe('not-null')
  })

  it('handles undefined values correctly', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', undefined)
      return { value, setValue }
    })
    
    expect(result.current.value).toBe(undefined)
    
    act(() => {
      result.current.setValue('defined')
    })
    
    expect(result.current.value).toBe('defined')
  })

  it('handles boolean values correctly', () => {
    localStorageMock.getItem.mockReturnValueOnce('false')
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', false)
      return { value, setValue }
    })
    
    expect(result.current.value).toBe(false)
    
    act(() => {
      result.current.setValue(true)
    })
    
    expect(result.current.value).toBe(true)
    expect(localStorageMock.setItem).toHaveBeenCalledWith('test-key', 'true')
  })

  it('handles number values correctly', () => {
    localStorageMock.getItem.mockReturnValueOnce('0')
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', 0)
      return { value, setValue }
    })
    
    expect(result.current.value).toBe(0)
    
    act(() => {
      result.current.setValue(42)
    })
    
    expect(result.current.value).toBe(42)
    expect(localStorageMock.setItem).toHaveBeenCalledWith('test-key', '42')
  })

  it('handles array values correctly', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', [])
      return { value, setValue }
    })
    
    expect(result.current.value).toEqual([])
    
    const newArray = [1, 2, 3]
    act(() => {
      result.current.setValue(newArray)
    })
    
    expect(result.current.value).toEqual(newArray)
    expect(localStorageMock.setItem).toHaveBeenCalledWith('test-key', '[1,2,3]')
  })

  it('handles localStorage errors gracefully', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const originalSetItem = localStorageMock.setItem
    localStorageMock.setItem.mockImplementation(() => {
      throw new Error('localStorage quota exceeded')
    })
    
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    
    const { result } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', 'initial')
      return { value, setValue }
    })
    
    act(() => {
      result.current.setValue('new-value')
    })
    
    expect(result.current.value).toBe('new-value')
    expect(consoleSpy).toHaveBeenCalled()
    
    localStorageMock.setItem = originalSetItem
    consoleSpy.mockRestore()
  })

  it('handles localStorage getItem errors gracefully', () => {
    const originalGetItem = localStorageMock.getItem
    localStorageMock.getItem.mockImplementation(() => {
      throw new Error('localStorage access denied')
    })
    
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    
    const { result } = renderHook(() => {
      const [value] = useLocalStorage('test-key', 'fallback-value')
      return value
    })
    
    expect(result.current).toBe('fallback-value')
    expect(consoleSpy).toHaveBeenCalled()
    
    localStorageMock.getItem = originalGetItem
    consoleSpy.mockRestore()
  })

  it('handles invalid JSON in localStorage', () => {
    localStorageMock.getItem.mockReturnValueOnce('invalid-json')
    
    const { result } = renderHook(() => {
      const [value] = useLocalStorage('test-key', 'fallback-value')
      return value
    })
    
    expect(result.current).toBe('fallback-value')
  })

  it('maintains separate state for different keys', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const { result: result1 } = renderHook(() => {
      const [value, setValue] = useLocalStorage('key1', 'value1')
      return { value, setValue }
    })
    
    localStorageMock.getItem.mockReturnValueOnce(null)
    const { result: result2 } = renderHook(() => {
      const [value, setValue] = useLocalStorage('key2', 'value2')
      return { value, setValue }
    })
    
    expect(result1.current.value).toBe('value1')
    expect(result2.current.value).toBe('value2')
    
    act(() => {
      result1.current.setValue('new-value1')
    })
    
    expect(result1.current.value).toBe('new-value1')
    expect(result2.current.value).toBe('value2')
  })

  it('persists state across re-renders', () => {
    localStorageMock.getItem.mockReturnValueOnce(null)
    const { result, rerender } = renderHook(() => {
      const [value, setValue] = useLocalStorage('test-key', 'initial')
      return { value, setValue }
    })
    
    act(() => {
      result.current.setValue('persisted-value')
    })
    
    rerender()
    
    expect(result.current.value).toBe('persisted-value')
  })
})
