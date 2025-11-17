import React, { useEffect, useState } from 'react'
import { drawCard, newDeck } from './api'

function Memory() {
  const [deckId, setDeckId] = useState(null)
  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [win, setWin] = useState(false)

  useEffect(() => {
    const init = async () => {
      const deck = await newDeck()
      setDeckId(deck.deck_id)

      const data = await drawCard(deck.deck_id, 10)
      let selected = data.cards.map(card => ({
        ...card,
        id: Math.random(),
      }))

      const doubled = [...selected, ...selected.map(c => ({ ...c, id: Math.random() }))]

      const shuffled = doubled.sort(() => Math.random() - 0.5)
      setCards(shuffled)
    }
    init()
  }, [])

  const handleFlip = (id) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return

    const newFlipped = [...flipped, id]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped.map(fid => cards.find(c => c.id === fid))

      if (first.code === second.code) {
        setMatched(prev => [...prev, first.id, second.id])
      }
      setTimeout(() => setFlipped([]), 1000)
    }
  }

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      setWin(true)
    }
  }, [matched, cards])


  return (
    <div className='memory-container'>
      <h1>Memory Game</h1>

      <div className="memory-grid">
        {cards.map(card => {
          const isFlipped = flipped.includes(card.id) || matched.includes(card.id)
          return (
            <div
              key={card.id}
              className={`memory-card ${isFlipped ? 'flipped' : ''}`}
              onClick={() => handleFlip(card.id)}>
              {isFlipped
                ? <img src={card.image} />
                : <img src="https://deckofcardsapi.com/static/img/back.png" />
              }
            </div>
          )
        })}
      </div>

      {win && <p className='win-text'>YOU WIN!</p>}
    </div>
  )
}

export default Memory