import { createTheme } from '@mui/material/styles'

export const getDesignTokens = (mode) => {
  // Normalize mode to either 'light' or 'dark'
  const paletteMode = mode === 'dark' ? 'dark' : 'light'
  return {
    palette: {
      mode: paletteMode,
      ...(paletteMode === 'light'
        ? {
            primary: { main: '#1976d2' },
            secondary: { main: '#9c27b0' },
            background: { default: '#f5f7fb', paper: '#ffffff' },
          }
        : {
            primary: { main: '#90caf9' },
            secondary: { main: '#ce93d8' },
            background: { default: '#0f1724', paper: '#121827' },
          }),
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: {
        styleOverrides: { root: { textTransform: 'none', borderRadius: 10 } },
      },
      MuiCard: {
        styleOverrides: { root: { borderRadius: 12, boxShadow: '0 6px 18px rgba(0,0,0,0.08)' } },
      },
    },
  }
}

export default function createAppTheme(mode = 'light'){
  return createTheme(getDesignTokens(mode))
}
