# React Testing Demo with Vitest

[![CI](https://github.com/your-org-or-user/react-testing-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/your-org-or-user/react-testing-demo/actions/workflows/ci.yml)

A comprehensive React.js project demonstrating testing best practices using Vitest, React Testing Library, and Jest DOM. This project showcases various testing scenarios from basic component testing to advanced patterns like custom hooks and utility functions.

## 🚀 Features

- **Modern React 19** with Vite build tool
- **Comprehensive Testing Suite** using Vitest
- **React Testing Library** for component testing
- **Custom Hooks Testing** with proper mocking
- **Utility Function Testing** for pure functions
- **Form Validation Testing** with user interactions
- **State Management Testing** including effects and callbacks
- **Responsive UI** with Tailwind CSS
- **CI Ready**: GitHub Actions runs lint, tests, and coverage on push/PR

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Button.jsx       # Reusable button with variants
│   ├── Counter.jsx      # State management demo
│   ├── UserForm.jsx     # Form handling and validation
│   ├── ThemeToggle.jsx  # Custom hook usage
│   └── __tests__/       # Component tests
├── hooks/               # Custom hooks
│   ├── useLocalStorage.js
│   └── __tests__/       # Hook tests
├── utils/               # Utility functions
│   ├── validation.js    # Form validation utilities
│   └── __tests__/       # Utility tests
├── test/                # Test configuration
│   └── setup.js         # Test setup file
└── App.jsx              # Main application
```

## 🧪 Testing Examples Covered

### 1. Basic Component Testing
- **Button Component**: Props, variants, sizes, states, click handlers
- **Rendering**: Default props, custom props, conditional rendering
- **User Interactions**: Click events, disabled states, event handling

### 2. State Management Testing
- **Counter Component**: useState, useEffect, useCallback
- **State Updates**: Increment/decrement, boundaries, history tracking
- **Side Effects**: Even/odd detection, history management

### 3. Form Testing
- **UserForm Component**: Form validation, user input, submission
- **Validation Logic**: Required fields, email format, age boundaries
- **User Experience**: Error handling, loading states, form reset

### 4. Custom Hook Testing
- **useLocalStorage Hook**: localStorage persistence, error handling
- **Hook Behavior**: State updates, function updates, complex objects
- **Mocking**: localStorage mocking, error simulation

### 5. Utility Function Testing
- **Validation Functions**: Email, password, age, name, phone validation
- **Pure Functions**: Input/output testing, edge cases, error scenarios
- **Form Validation**: Rule-based validation, multiple error handling

### 6. Advanced Testing Patterns
- **Mocking**: Hooks, localStorage, DOM APIs
- **Async Testing**: Form submissions, loading states
- **User Event Simulation**: Typing, clicking, form interactions
- **Test Coverage**: Edge cases, error boundaries, accessibility

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd react-testing-demo

# Install dependencies
npm install

# Start development server
npm run dev
```

### Running Tests
```bash
# Run tests in watch mode
npm test

# Run tests once
npm run test:run

# Run tests with UI (if @vitest/ui is installed)
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 🧪 Test Commands Explained

| Command | Description |
|---------|-------------|
| `npm test` | Runs tests in watch mode (interactive) |
| `npm run test:run` | Runs all tests once and exits |
| `npm run test:ui` | Runs tests with Vitest UI (visual interface) |
| `npm run test:coverage` | Runs tests and generates coverage report |

## 📚 Testing Best Practices Demonstrated

### 1. Test Organization
- **Describe blocks** for logical grouping
- **Clear test names** that describe behavior
- **Setup and teardown** with beforeEach/afterEach
- **Related tests** grouped together

### 2. Component Testing
- **Render testing** with proper test IDs
- **Props testing** for different configurations
- **User interaction testing** with userEvent
- **State change verification** after actions

### 3. Mocking Strategies
- **Hook mocking** for custom hooks
- **API mocking** for external dependencies
- **Browser API mocking** (localStorage, DOM)
- **Function mocking** for callbacks

### 4. Assertion Patterns
- **Element presence** with toBeInTheDocument()
- **Text content** with toHaveTextContent()
- **CSS classes** with toHaveClass()
- **Attribute values** with toHaveAttribute()
- **Function calls** with toHaveBeenCalled()

### 5. User Experience Testing
- **Form validation** error messages
- **Loading states** during async operations
- **Disabled states** for buttons
- **Error handling** for failed operations

## 🔧 Configuration Files

### Vite Config (`vite.config.js`)
```javascript
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
```

### Test Setup (`src/test/setup.js`)
```javascript
import '@testing-library/jest-dom'
```

### Package.json Scripts
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage"
  }
}
```

## 🎯 Key Testing Concepts

### 1. Testing Library Philosophy
- **Test behavior, not implementation**
- **Use queries that resemble user interactions**
- **Focus on accessibility and user experience**

### 2. Test Data Attributes
- **data-testid**: For element identification
- **Semantic queries**: getByRole, getByLabelText
- **User-centric**: getByText, getByPlaceholderText

### 3. Async Testing
- **waitFor**: For asynchronous state changes
- **userEvent**: For realistic user interactions
- **Mock timers**: For controlled async behavior

### 4. Error Boundary Testing
- **Error simulation**: Mocking failed operations
- **Graceful degradation**: Testing error states
- **User feedback**: Error message verification

## 🚀 Running the Demo

1. **Start the application**: `npm run dev`
2. **Navigate through tabs** to see different components
3. **Interact with components** to see their functionality
4. **Run tests** to see testing in action
5. **Explore test files** to understand testing patterns

## 📖 Learning Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Jest DOM Matchers](https://github.com/testing-library/jest-dom)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

## 🤝 Contributing

This project serves as a learning resource for React testing. Feel free to:
- Add more test scenarios
- Improve existing tests
- Add new components with tests
- Enhance testing patterns

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Testing! 🧪✨**
