import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, test, expect } from 'vitest'
import App from '../App'

describe('App 组件', () => {
  test('应该渲染 Vite + React 标题', () => {
    // Arrange (准备)
    render(<App />)

    // Act & Assert (执行 & 断言)
    expect(screen.getByText('Vite + React')).toBeInTheDocument()
  })

  test('应该渲染计数器按钮，初始值为 0', () => {
    // Arrange
    render(<App />)

    // Assert
    expect(screen.getByRole('button')).toHaveTextContent('count is 0')
  })

  test('点击按钮应该增加计数', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button')

    // Act
    await user.click(button)

    // Assert
    expect(button).toHaveTextContent('count is 1')
  })

  test('多次点击按钮应该连续增加计数', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button')

    // Act
    await user.click(button)
    await user.click(button)
    await user.click(button)

    // Assert
    expect(button).toHaveTextContent('count is 3')
  })

  test('应该渲染 Vite 和 React 的 logo', () => {
    // Arrange
    render(<App />)

    // Assert
    const viteLogo = screen.getByAltText('Vite logo')
    const reactLogo = screen.getByAltText('React logo')

    expect(viteLogo).toBeInTheDocument()
    expect(reactLogo).toBeInTheDocument()
  })
})