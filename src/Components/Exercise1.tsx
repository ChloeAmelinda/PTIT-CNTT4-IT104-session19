import React, { useMemo } from 'react'

export default function Exercise1() {
    const cartItem = [
        {id:1,name:'jollibee',price:1000, quantity:2},
        {id:2,name:'kfc',price:1000, quantity:2}
    ]
    let total = useMemo( ()=>{
        return cartItem.reduce( (sum,item)=> sum+ item.price * item.quantity,0)
    },[cartItem])
  return (
    <div>
      <h2>bai 1:</h2>
      <ul>{cartItem.map(item => (
        <li key={item.id}>
            {item.name}-{item.price}-{item.quantity}
        </li>
      ))}</ul>
      <p>{total}</p>
    </div>
  )
}
