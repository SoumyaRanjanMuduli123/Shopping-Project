import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }){
  const [cart, setCart] = useState([])

  function addToCart(product, qty = 1){
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id)
      if(existing){
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p)
      }
      return [...prev, { ...product, qty }]
    })
  }

  function removeFromCart(productId){
    setCart(prev => prev.filter(p => p.id !== productId))
  }

  function increaseQty(productId, amount = 1){
    setCart(prev => prev.map(p => p.id === productId ? { ...p, qty: (p.qty||1) + amount } : p))
  }

  function decreaseQty(productId, amount = 1){
    setCart(prev => prev.map(p => p.id === productId ? { ...p, qty: (p.qty||1) - amount } : p).filter(p => p.qty > 0))
  }

  function clearCart(){
    setCart([])
  }

  const cartCount = cart.reduce((s, p) => s + (p.qty || 0), 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, increaseQty, decreaseQty, clearCart, cartCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  return useContext(CartContext)
}

export default CartContext
