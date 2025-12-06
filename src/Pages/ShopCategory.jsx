import React from 'react'
import all_product from '../assets/all_product'
import Item from '../Components/Item/Item'
import './Shop.css'

const ShopCategory = ({ category }) => {
  const items = all_product.filter(p => p.category === category)

  return (
    <div>
      <h2 style={{padding:24, textTransform:'capitalize'}}>{category} collection</h2>
      <div className="product-grid">
        {items.map(product => (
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

export default ShopCategory
