import React from 'react'
import Hero from '../Components/Hero/Hero'
import Item from '../Components/Item/Item'
import all_product from '../assets/all_product'
import './Shop.css'
import bannerImg from '../assets/banner.jpg'
import promoImg from '../assets/exclusive_image.webp'
import { Link } from 'react-router-dom'
const Shop = () => {
  return (
    <div>
      <Hero/>
      <div className="promo-row">
        <div className="promo-main">
          <div className="promo-media">
            <img src={bannerImg} alt="Super Sale" />
            <div className="promo-overlay">
              <div className="promo-text">
                <h3>Super Sale</h3>
                <p>Up to 50% off — limited time</p>
                <Link className="promo-cta" to="/women">Shop Women</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="promo-side">
          <div className="promo-media">
            <img src={promoImg} alt="Offer" />
            <div className="promo-overlay">
              <div className="promo-text">
                <h4>Exclusive Offer</h4>
                <p>New arrivals at great prices</p>
                <Link className="promo-cta" to="/men">Shop Men</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="product-grid">
        {all_product.map(product => (
          <Item
            key={product.id}
            id={product.id}
            image={product.image}
            name={product.name}
            new_price={product.new_price}
            old_price={product.old_price}
          />
        ))}
      </div>
    </div>
  )
}

export default Shop
 
