import React from 'react'
import { useCart } from '../Context/CartContext'

const Cart = () => {
  const { cart, removeFromCart, clearCart, increaseQty, decreaseQty } = useCart()

  if(cart.length === 0) return <div style={{padding:24}}>Your cart is empty</div>

  const total = cart.reduce((s, p) => s + (p.new_price * (p.qty || 1)), 0)

  return (
    <div style={{padding:24}}>
      <h2>Your Cart</h2>
      <div style={{display:'grid', gap:12, marginTop:12}}>
        {cart.map(item => (
          <div key={item.id} style={{display:'flex', gap:12, alignItems:'center'}}>
            <img src={item.image} alt={item.name} style={{width:80, height:80, objectFit:'cover', borderRadius:6}}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>{item.name}</div>
              <div style={{color:'#666'}}>${item.new_price} × {item.qty}</div>
            </div>
            <div style={{display:'flex', gap:8, alignItems:'center'}}>
              <button onClick={() => decreaseQty(item.id, 1)} style={{padding:'6px 8px'}}>-</button>
              <div style={{minWidth:28, textAlign:'center'}}>{item.qty}</div>
              <button onClick={() => increaseQty(item.id, 1)} style={{padding:'6px 8px'}}>+</button>
              <button onClick={() => removeFromCart(item.id)} style={{background:'#ef4444', color:'#fff', border:'none', padding:'8px 10px', borderRadius:6}}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:16, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontSize:18}}>Total: <strong>${total.toFixed(2)}</strong></div>
        <div>
          <button onClick={() => clearCart()} style={{marginRight:12}}>Clear</button>
          <button style={{background:'#059669', color:'#fff', border:'none', padding:'10px 14px', borderRadius:6}}>Checkout</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
