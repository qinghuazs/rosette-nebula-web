import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HeroNebula } from './components/nebula/HeroNebula'
import { StarSky } from './components/nebula/StarSky'
import './demo.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StarSky className="sky" />
    <HeroNebula className="cloud" />
  </StrictMode>,
)
