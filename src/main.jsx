import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/anybody/standard.css'
import '@fontsource-variable/instrument-sans/index.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './styles.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Konsolu açanlara, eski sitedeki developer.php'den selam.
console.log(`class Developer {
  public $name = "Efe.Yok";
  public $role = "Software Developer";
  public $location = "Turkiye";
  public $status = "Learning...";
}`)
