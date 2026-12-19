import React from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../theme/ThemeContext'

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className={`theme-toggle ${className}`}
    >
      {theme === 'dark' ? <FiSun size={15} /> : <FiMoon size={15} />}
    </button>
  )
}

export default ThemeToggle
