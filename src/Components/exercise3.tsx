import React, { useRef, useState, type ChangeEvent } from 'react'

export default function exercise3() {
    let [input, setInputvalue ] = useState('')
    const ref = useRef(0)
    let handleChanged = (e:ChangeEvent<HTMLInputElement>)=>{
        setInputvalue(e.target.value)
        ref.current++
    }

  return (
    <div>
      <h2>Bai 3</h2>
      <h2>Componet render count </h2>
      <input type="text" value={input} onChange={handleChanged} />
      <p>component rendered:{ref.current} </p>
    </div> 
  )
}
