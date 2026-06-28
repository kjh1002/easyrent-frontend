import { createRoot } from 'react-dom/client'
import '@brand/theme.css'
import './styles/_common/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <App />
)
