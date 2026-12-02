import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { audioSynth } from './utils/audioSynth'

// Attempt default background music playback immediately on script boot
audioSynth.enableByDefault()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
