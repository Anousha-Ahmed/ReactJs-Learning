import React from 'react'

const Button = ({label,onProfileClick}) => {
  return (
    <>
      <button onClick={onProfileClick}>{label}</button>
      {/* <button oncClick={addToCart}>{Add to cart}</button> */}
    </>
  )
}

export default Button
