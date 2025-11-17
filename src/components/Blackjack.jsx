import React, { useEffect, useState } from 'react'
import { drawCard, newDeck } from './api'

function Blackjack() {
  const [deckId, setDeckId] = useState(null)
  const [playerCards, setPlayerCards] = useState([])
  const [dealerCards, setDealerCards] = useState([])
  const [result, setResult] = useState("")
  const [isStand, setIsStand] = useState(false)

  useEffect(() => {
    const initGame = async () => {
      const deck = await newDeck()
      setDeckId(deck.deck_id)
    }
    initGame()
  }, [])

  const startGame = async () => {
    if (!deckId) return
    const playerDraw = await drawCard(deckId, 2)
    const dealerDraw = await drawCard(deckId, 2)
    setPlayerCards(playerDraw.cards)
    setDealerCards(dealerDraw.cards)
    setResult("")
    setIsStand(false)
  }


  const calculateValue = (cards) => {
    let value = 0
    let aces = 0
    for (let c of cards) {
      if (["KING", "QUEEN", "JACK"].includes(c.value)) value += 10
      else if (c.value === "ACE") {
        value += 11
        aces += 1
      } else value += parseInt(c.value)
    }

    while (value > 21 && aces > 0) {
      value -= 10
      aces -= 1
    }
    return value
  }

  const handleHit = async () => {
    const data = await drawCard(deckId, 1)
    const newCards = [...playerCards, data.cards[0]]
    setPlayerCards(newCards)
    const total = calculateValue(newCards)
    if (total > 21) setResult("BUST! YOU LOST")
  }

  const handleStand = async () => {
    setIsStand(true)
    let dealerHand = [...dealerCards]
    while (calculateValue(dealerHand) < 17) {
      const data = await drawCard(deckId, 1)
      dealerHand.push(data.cards[0])
    }
    setDealerCards(dealerHand)

    const playerValue = calculateValue(playerCards)
    const dealerValue = calculateValue(dealerHand)

    if (dealerValue > 21) setResult("DEALER BUST! YOU WIN")
    else if (playerValue > dealerValue) setResult("YOU WIN")
    else if (playerValue < dealerValue) setResult("YOU LOSE")
    else setResult("DRAW")
  }

  return (
    <div className='blackjack-container'>
      <h1>BLACKJACK</h1>

      {!playerCards.length ? (
        <button className='start-button'
          onClick={startGame}>
          START GAME
        </button>
      ) : (
        <>
          <div className="hand-section">
            <h2>Your Hand ({calculateValue(playerCards)}) </h2>
            <div className="card-row">
              {playerCards.map((card, i) => (
                <img
                  key={i}
                  src={card.image}
                  className='playing-card' />
              ))}
            </div>
          </div>

          <div className="hand-section">
            <h2>Dealer ({isStand ? calculateValue(dealerCards) : "?"}) </h2>
            <div className="card-row">
              {dealerCards.map((card, i) => (
                <img
                  key={i}
                  src={
                    i === 0 || isStand
                      ? card.image
                      : "https://deckofcardsapi.com/static/img/back.png"
                  }
                  className='playing-card' />
              ))}
            </div>
          </div>

          {!result && !isStand && calculateValue(playerCards) <= 21 && (
            <div className='controls'>
              <button
                onClick={handleHit}
                className='hit-btn'>HIT
              </button>
              <button onClick={handleStand}
                className='stand-btn'>
                STAND
              </button>
            </div>
          )}

          {result && (
            <>
              <p className='result-text'> {result} </p>
              <button className='restart-btn'
                onClick={startGame}>
                PLAY AGAIN
              </button>
            </>
          )}
        </>
      )}

    </div>
  )
}

export default Blackjack