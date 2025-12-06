import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../Context/CartContext'
import { useRatings } from '../../Context/RatingsContext'
import star from '../../assets/star_icon.png'
import starEmpty from '../../assets/star_dull_icon.png'
import "./Item.css"

const Item = (props) => {
  const { addToCart, cart } = useCart()
  const [qty, setQty] = useState(0)
  const [added, setAdded] = useState(false)
  const current = (cart.find(p => p.id === props.id) || {}).qty || 0
  const [localCurrent, setLocalCurrent] = useState(current)

  function handleAdd(){
    const toAdd = (Number(qty) || 0) > 0 ? Number(qty) : 1
    addToCart({ id: props.id, name: props.name, image: props.image, new_price: props.new_price }, toAdd)
    setLocalCurrent(prev => (Number(prev) || 0) + toAdd)
    setQty(prev => (Number(prev) || 0) + toAdd)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  const { getRating, submitRating, getUserRating } = useRatings()
  const { avg, count } = getRating(props.id)
  const userRating = getUserRating(props.id)

  React.useEffect(()=>{
    setLocalCurrent(current)
  },[current])

  return (
    <div className='item'>
      <Link to={`/product/${props.id}`} style={{textDecoration: 'none', color: 'inherit'}}>
        <img src={props.image} alt={props.name} />
        <p>{props.name}</p>
      </Link>
      <div className='item-rating' style={{display:'flex', alignItems:'center', gap:8}}>
        <div style={{display:'flex', gap:4}}>
          {Array.from({length:5}).map((_,i)=> (
            <img
              key={i}
              src={ i < Math.round(avg) ? star : starEmpty }
              alt="star"
              style={{width:16, height:16, cursor:'pointer', opacity: userRating>0 && (i < userRating) ? 1 : 0.95}}
              onClick={() => { submitRating(props.id, i+1) }}
            />
          ))}
        </div>
        <div style={{color:'#6b7280', fontSize:13}}>
          {avg > 0 ? avg.toFixed(1) : ''}
          {count > 0 ? ` (${count})` : ''}
        </div>
      </div>
      <div className='item-prices'>
        <div className="item-price-new">
            ${props.new_price}
        </div>
        <div className="item-price-old">
            ${props.old_price}
        </div>
      </div>
      <div style={{display:'flex', gap:8, alignItems:'center', marginTop:8}}>
        <input type="number" min={0} value={qty} onChange={e => setQty(Math.max(0, Number(e.target.value||0)))} style={{width:56, padding:6}} />
        <button onClick={handleAdd} style={{padding:'8px 12px', background:'#0ea5a4', color:'#fff', border:'none', borderRadius:6}}>Add</button>
        {added && <span style={{color:'#059669'}}>✓</span>}
        {localCurrent > 0 && <div className="qty-badge">{localCurrent}</div>}
      </div>
    </div>
  )
}

export default Item
