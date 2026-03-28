import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import A2 from "./components/A2";
import 'bootstrap/dist/css/bootstrap.min.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <A2 />
  </StrictMode>,
)
