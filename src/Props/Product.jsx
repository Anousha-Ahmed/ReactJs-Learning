import React from 'react'

const Product = ({list,addToCart}) => {
  return (
    <>
    <h2>Product List</h2>
    <ul>
      {list.map((listItem,index)=>(
        <li key={index}>
            <div>
                Name:{listItem.name}<br/>
                Price:{listItem.price}<br/>
                Category:{listItem.category}<br/>
                <button onClick={addToCart}>Add to Cart</button><br/>
            </div>
        </li>
        
      ))}
    </ul>
    </>
  )
}

export default Product
