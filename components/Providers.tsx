"use client"
import { ReactNode, useEffect, useState } from 'react'
import { MantineProvider, ColorScheme, ColorSchemeProvider } from '@mantine/core'
import { useServerInsertedHTML } from 'next/navigation'
import { ServerStyles, createStylesServer } from '@mantine/next'

const stylesServer = createStylesServer()

export default function Providers({ children }: { children: ReactNode }) {
  const [colorScheme, setColorScheme] = useState<ColorScheme>('light')

  useEffect(() => {
    try {
      const stored = localStorage.getItem('mantine-color-scheme')
      if (stored === 'dark' || stored === 'light') setColorScheme(stored)
    } catch (e) {
      // ignore
    }
  }, [])

  const toggleColorScheme = (value?: ColorScheme) => {
    const next = value || (colorScheme === 'dark' ? 'light' : 'dark')
    setColorScheme(next)
    try {
      localStorage.setItem('mantine-color-scheme', next)
    } catch (e) {
      // ignore
    }
  }

  useServerInsertedHTML(() => <ServerStyles html="" server={stylesServer} />)

  return (
    <ColorSchemeProvider colorScheme={colorScheme} toggleColorScheme={toggleColorScheme}>
      <MantineProvider withNormalizeCSS withGlobalStyles theme={{ colorScheme }}>
        {children}
      </MantineProvider>
    </ColorSchemeProvider>
  )
}
