import React, { useState, useEffect } from 'react'
import { newDeck, drawCard } from './api'
import cardMeanings from './tarotMeanings'

const valueMap = {
  "ACE": "ACE",
  "2": "TWO",
  "3": "THREE",
  "4": "FOUR",
  "5": "FIVE",
  "6": "SIX",
  "7": "SEVEN",
  "8": "EIGHT",
  "9": "NINE",
  "10": "TEN",
  "JACK": "JACK",
  "QUEEN": "QUEEN",
  "KING": "KING"
}

function Tarot() {
  const [deckId, setDeckId] = useState(null)
  const [selectedCards, setSelectedCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])

  
  useEffect(() => {
    const initDeck = async () => {
      const deck = await newDeck()
      if (deck) setDeckId(deck.deck_id)
    }
    initDeck()
  }, [])

  const drawCardsHandler = async () => {
    if (!deckId) return
    const data = await drawCard(deckId, 3)
    if (data && data.cards) {
      setSelectedCards(data.cards)
      setFlippedCards([])
    }
  }

  const handleFlip = (index) => {
    if (!flippedCards.includes(index)) {
      setFlippedCards([...flippedCards, index])
    }
  }

  return (
    <div className='tarot-container'>
      <h1>Card Reading</h1>
      <p className='tarot-subtitle'>Draw 3 cards: PAST - PRESENT - FUTURE</p>

      {!selectedCards.length ? (
        <button className='tarot-button' onClick={drawCardsHandler}>Draw Cards</button>
      ) : (
        <>
          <div className='tarot-grid'>
            {selectedCards.map((card, i) => {
              const isFlipped = flippedCards.includes(i)
              const meaningKey = `${valueMap[card.value]} of ${card.suit}`
              const meaning = cardMeanings[meaningKey] || "No description available"

              return (
                <div key={i} className='tarot-card'>
                  <div
                    className='tarot-inner'
                    style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                    onClick={() => handleFlip(i)}
                  >
                    
                    <div className='tarot-front'>
                      <p style={{marginTop: "80px", fontWeight:"600"}}>{["Past", "Present", "Future"][i]}</p>
                    </div>
                    
                    <div className='tarot-back'>
                      {isFlipped && <img src={card.image} alt={card.code} />}
                    </div>
                  </div>

                 
                  {isFlipped && (
                    <div className='tarot-meaning'>
                      <h2>{card.value} of {card.suit}</h2>
                      <p>{meaning}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <button className='tarot-button' onClick={drawCardsHandler}>Draw Again</button>
        </>
      )}
    </div>
  )
}

export default Tarot
