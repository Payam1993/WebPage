import { createContext, useContext, useEffect, useState } from 'react'
import { readSiteContent } from './siteContent'

const SiteContentContext = createContext(readSiteContent())

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(readSiteContent)

  useEffect(() => {
    const refresh = () => setContent(readSiteContent())
    window.addEventListener('lavin-content', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('lavin-content', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  )
}

export function useSiteContent() {
  return useContext(SiteContentContext)
}
