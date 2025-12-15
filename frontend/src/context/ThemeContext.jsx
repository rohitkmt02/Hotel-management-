import React, { createContext, useContext, useMemo, useState, useEffect } from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'
import createAppTheme from '../ui/theme'

const ThemeContext = createContext()

export function useThemeContext(){ return useContext(ThemeContext) }

export function ThemeContextProvider({ children }){
  const [mode, setMode] = useState(() => {
    try{
      const stored = localStorage.getItem('theme')
      if (stored === 'dark') return 'dark'
      return 'light'
    }catch(e){ return 'light' }
  })

  useEffect(()=>{ try{ localStorage.setItem('theme', mode) }catch(e){} }, [mode])

  const theme = useMemo(()=> createAppTheme(mode), [mode])

  const toggleMode = () => setMode(m => m === 'light' ? 'dark' : 'light')

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  )
}
