import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './Context/CartContext'
import { RatingsProvider } from './Context/RatingsContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <RatingsProvider>
        <App />
      </RatingsProvider>
    </CartProvider>
  </StrictMode>,
)
