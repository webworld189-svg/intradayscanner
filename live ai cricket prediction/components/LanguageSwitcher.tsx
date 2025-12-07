'use client'

import { useState, useEffect } from 'react'
import { getLanguage, setLanguage, type Language } from '@/lib/i18n'
import Dropdown from './Dropdown'

const languages = [
  { value: 'en', label: 'English', icon: '🇬🇧' },
  { value: 'hi', label: 'हिंदी (Hindi)', icon: '🇮🇳' },
  { value: 'ur', label: 'اردو (Urdu)', icon: '🇵🇰' },
  { value: 'bn', label: 'বাংলা (Bengali)', icon: '🇧🇩' },
  { value: 'ta', label: 'தமிழ் (Tamil)', icon: '🇮🇳' },
  { value: 'te', label: 'తెలుగు (Telugu)', icon: '🇮🇳' },
]

interface LanguageSwitcherProps {
  onLanguageChange?: (lang: Language) => void
}

export default function LanguageSwitcher({ onLanguageChange }: LanguageSwitcherProps) {
  const [currentLang, setCurrentLang] = useState<Language>('en')

  useEffect(() => {
    setCurrentLang(getLanguage())
  }, [])

  const handleLanguageChange = (value: string) => {
    const lang = value as Language
    setLanguage(lang)
    setCurrentLang(lang)
    onLanguageChange?.(lang)
    // Reload page to apply translations
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  }

  return (
    <Dropdown
      options={languages}
      value={currentLang}
      onChange={handleLanguageChange}
      placeholder="Select Language"
    />
  )
}
