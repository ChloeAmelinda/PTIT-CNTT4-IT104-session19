import React, { useState } from 'react'

export default function Exercise5() {
  let Qoute = [
    'Changiuoi',
    'Chang xinh gai',
    'Chang ngoan xinh yeu'
  ]

  let [quote, setQuote] = useState<string>(Qoute[0])

  let getRandomQuote = () => {
    let random = Math.floor(Math.random() * Qoute.length)
    setQuote(Qoute[random]) // ✅ lấy phần tử trong mảng
  }

  return (
    <div>
      <h2>Bai 5</h2>
      <p>{quote}</p>
      <button onClick={getRandomQuote}>Next text</button>
    </div>
  )
}
