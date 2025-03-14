//Aqui importaremos las paginas que se vayan a utilizar asi como App.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'


//Aqui van todas las rutas de las paginas que se mostraran en el front

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)