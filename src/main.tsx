import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

try {
  if (!localStorage.getItem('df-dev-activity-link')) {
    localStorage.setItem('df-dev-activity-link', 'https://github.com/ezrishab')
  }
} catch {

}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
