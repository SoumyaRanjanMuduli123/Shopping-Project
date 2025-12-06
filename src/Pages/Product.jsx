import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import all_product from '../assets/all_product'
import { useCart } from '../Context/CartContext'
import './Product.css'
import { useRatings } from '../Context/RatingsContext'
import star from '../assets/star_icon.png'
import starEmpty from '../assets/star_dull_icon.png'

const Product = () => {
  const { productId } = useParams()
  const product = all_product.find(p => String(p.id) === String(productId))
  const { addToCart, cart } = useCart()
  const { getRating, submitRating, getUserRating } = useRatings()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if(!product) return <div style={{padding:24}}>Product not found</div>

  const current = (cart.find(p => p.id === product.id) || {}).qty || 0
  const [localCurrent, setLocalCurrent] = useState(current)
  const { avg, count } = getRating(product.id)
  const [userRating, setUserRating] = useState(() => getUserRating(product.id) || 0)

  function handleAdd(){
    addToCart(product, qty)
    setLocalCurrent(prev => (Number(prev) || 0) + Number(qty || 0))
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  React.useEffect(()=>{ setLocalCurrent(current) }, [current])

  return (
    <div style={{padding:24, display:'flex', gap:24, alignItems:'flex-start'}}>
      <div style={{flex:'0 0 420px'}}>
        <img src={product.image} alt={product.name} style={{width:'100%', borderRadius:8}} />
      </div>
      <div style={{flex:1}}>
        <h1>{product.name}</h1>
        <p style={{color:'#666'}}>{product.category}</p>
        <h2 style={{color:'#111'}}>${product.new_price}</h2>
        <p style={{textDecoration:'line-through', color:'#888'}}>${product.old_price}</p>
        <div style={{marginTop:16}}>
          <div style={{display:'flex', alignItems:'center', gap:12}}>
            <label style={{marginRight:8}}>Qty:</label>
            <input type="number" value={qty} min={1} onChange={e => setQty(Math.max(1, Number(e.target.value||1)))} style={{width:60, marginRight:12, padding:6}} />
            <button onClick={handleAdd} style={{padding:'12px 18px', background:'#0ea5a4', color:'#fff', border:'none', borderRadius:6}}>Add to cart</button>
            {added && <span style={{marginLeft:12, color:'#059669'}}>Added ✓</span>}
            {localCurrent > 0 && <span style={{marginLeft:12, padding:'4px 8px', background:'#111', color:'#fff', borderRadius:12}}>{localCurrent}</span>}
          </div>

          <div style={{marginTop:12}}>
            <div style={{display:'flex', alignItems:'center', gap:10}}>
              <div style={{display:'flex', gap:6}}>
                {Array.from({length:5}).map((_,i)=> {
                  const display = userRating > 0 ? userRating : Math.round(avg)
                  return (
                    <img
                      key={i}
                      src={ i < display ? star : starEmpty }
                      alt="star"
                      style={{width:20, height:20, cursor:'pointer'}}
                      onClick={() => { submitRating(product.id, i+1); setUserRating(i+1) }}
                    />
                  )
                })}
              </div>
              <div style={{color:'#6b7280'}}>
                {avg > 0 ? avg.toFixed(1) : '—'}{count > 0 ? ` (${count})` : ''}
              </div>
              {userRating>0 && <div style={{marginLeft:12, color:'#059669'}}>Your rating: {userRating}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product
