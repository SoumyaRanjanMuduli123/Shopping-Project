import React, { useState } from 'react'
import './Footer.css'
import all_product from '../../assets/all_product'
import { useRatings } from '../../Context/RatingsContext'

const Footer = () => {
  const [email, setEmail] = useState('')
  const { getRating } = useRatings()

  // compute top 3 featured products by rating avg
  const top = all_product
    .filter(p => p.featured)
    .map(p => {
      const r = getRating(p.id)
      return { ...p, rating: (r.avg && r.avg > 0) ? r.avg : (p.rating && p.rating > 0 ? p.rating : null), count: r.count || p.ratingCount || 0 }
    })
    .sort((a,b) => (b.rating || 0) - (a.rating || 0))
    .slice(0,3)

  function subscribe(e){
    e.preventDefault()
    if(!email) return alert('Enter email to subscribe')
    setEmail('')
    alert('Thanks — subscription saved (demo)')
  }

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-col footer-brand">
          <h3>Maa Bramhani Devi Cloth Store</h3>
          <p>Quality clothing for everyone. Fast delivery &amp; easy returns.</p>
          <div className="socials" aria-hidden>
            <a href="#" aria-label="facebook" className="social" title="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M22 12C22 6.477 17.523 2 12 2S2 6.477 2 12c0 5 3.657 9.128 8.438 9.878v-6.99H7.898v-2.888h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.242 0-1.63.772-1.63 1.562v1.874h2.773l-.443 2.888h-2.33V21.88C18.343 21.128 22 17 22 12z" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" aria-label="instagram" className="social" title="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zM18.5 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" aria-label="whatsapp" className="social" title="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M20.52 3.48A11.81 11.81 0 0 0 12 .2C6.06.2 1.2 5.04 1.2 11a11.67 11.67 0 0 0 1.87 6.12L1 23l6.99-2a11.78 11.78 0 0 0 4.01.7c5.94 0 10.8-4.84 10.8-10.8 0-3.01-1.18-5.83-3.28-7.4zM12 20.2c-1.2 0-2.38-.33-3.42-.95l-.25-.15-4.17 1.2 1.17-3.94-.16-.26A8.73 8.73 0 0 1 3.2 11c0-4.85 3.95-8.8 8.8-8.8 4.86 0 8.8 3.95 8.8 8.8 0 4.85-3.95 8.8-8.8 8.8z" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-col footer-top">
          <h4>Top Picks</h4>
          <ul>
            {top.map(item => (
              <li key={item.id} className="top-item">
                <div className="thumb">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e)=>{ e.target.onerror=null; e.target.src='https://via.placeholder.com/64?text=No+Img' }}
                  />
                </div>
                <div>
                  <div className="top-name">{item.name}</div>
                  <div className="top-meta">
                    {item.rating ? <span className="rating-badge">{Number(item.rating).toFixed(1)} ⭐</span> : <span className="rating-badge" style={{opacity:0.7, background:'rgba(255,255,255,0.06)', color:'#334155'}}>New</span>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h4>Contact</h4>
          <p>Email: <a href="mailto:pratapchandramuduli5@gmail.com">pratapchandramuduli5@gmail.com</a></p>
          <p>Phone: <a href="tel:7008747703">7008747703</a></p>

          <form onSubmit={subscribe} className="newsletter">
            <label>Subscribe</label>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email" />
              <button className="btn" type="submit">Join</button>
            </div>
          </form>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Maa Bramhani Devi Cloth Store — All rights reserved</div>
    </footer>
  )
}

export default Footer
