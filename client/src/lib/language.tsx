import React, { createContext, useContext, useState } from 'react'

type Language = 'ID' | 'EN'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: (id: string, en: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'ID',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (id) => id,
})

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ID')

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ID' ? 'EN' : 'ID')
  }

  const t = (id: string, en: string) => {
    return language === 'ID' ? id : en
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
