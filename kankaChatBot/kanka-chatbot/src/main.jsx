import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {TextAndButton} from './App.jsx'

createRoot(document.querySelector('.js-container')).render(
  <StrictMode>
    <TextAndButton />
  </StrictMode>,
)