'use client'

import { useState, useRef, useEffect } from 'react'

interface DropdownOption {
  value: string
  label: string
  icon?: string
}

interface DropdownProps {
  options: DropdownOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  label?: string
}

export default function Dropdown({ options, value, onChange, placeholder = 'Select...', label }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selectedOption = options.find(opt => opt.value === value)

  return (
    <div className="relative" ref={dropdownRef}>
      {label && (
        <label className="block text-sm font-body text-gray-300 mb-2">
          {label}
        </label>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full glass border border-neon-blue/20 px-4 py-3 rounded-lg text-left flex items-center justify-between hover:border-neon-blue/50 transition-all duration-300"
      >
        <span className="text-white font-body">
          {selectedOption ? (
            <span className="flex items-center space-x-2">
              {selectedOption.icon && <span>{selectedOption.icon}</span>}
              <span>{selectedOption.label}</span>
            </span>
          ) : (
            <span className="text-gray-500">{placeholder}</span>
          )}
        </span>
        <span className={`text-neon-blue transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 glass-strong rounded-lg border border-neon-blue/30 shadow-glass overflow-hidden animate-slide-up">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange?.(option.value)
                setIsOpen(false)
              }}
              className={`
                w-full px-4 py-3 text-left flex items-center space-x-2 transition-all duration-200
                ${
                  value === option.value
                    ? 'bg-neon-blue/20 text-neon-blue'
                    : 'text-gray-300 hover:bg-neon-blue/10 hover:text-neon-blue'
                }
              `}
            >
              {option.icon && <span>{option.icon}</span>}
              <span className="font-body">{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

