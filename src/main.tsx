import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const fontsReady = Promise.race([
  Promise.all([
    document.fonts.load("800 1em 'Bricolage Grotesque'"),
    document.fonts.load("400 1em 'DM Sans'"),
    document.fonts.load("400 1em 'JetBrains Mono'"),
  ]).catch(() => undefined),
  new Promise((r) => setTimeout(r, 1500)),
])

fontsReady.then(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
))
