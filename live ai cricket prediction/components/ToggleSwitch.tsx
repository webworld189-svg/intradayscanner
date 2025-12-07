'use client'

import { useState, useEffect } from 'react'

interface ToggleSwitchProps {
  label?: string
  checked?: boolean
  onChange?: (checked: boolean) => void
}

export default function ToggleSwitch({ label, checked: controlledChecked, onChange }: ToggleSwitchProps) {
  const [isChecked, setIsChecked] = useState(controlledChecked ?? false)

  useEffect(() => {
    if (controlledChecked !== undefined) {
      setIsChecked(controlledChecked)
    }
  }, [controlledChecked])

  const handleToggle = () => {
    const newValue = !isChecked
    setIsChecked(newValue)
    onChange?.(newValue)
  }

  return (
    <div className="flex items-center space-x-3">
      {label && (
        <span className="text-gray-300 font-body text-sm">{label}</span>
      )}
      <button
        type="button"
        onClick={handleToggle}
        className={`
          relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:ring-offset-2 focus:ring-offset-dark-bg
          ${isChecked ? 'bg-gradient-primary' : 'bg-dark-surface border border-gray-600'}
        `}
        role="switch"
        aria-checked={isChecked}
      >
        <span
          className={`
            inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300
            ${isChecked ? 'translate-x-6' : 'translate-x-1'}
          `}
        />
      </button>
    </div>
  )
}

