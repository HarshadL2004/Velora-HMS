import React from 'react'

const Button = ({text, className , onClick, type="submit" }) => {
  return (
      <button type= {type} className={`btn ${className}`} onClick={onClick}>{ text }</button>
  )
}

export default Button
