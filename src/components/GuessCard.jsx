import React, { useEffect, useState } from 'react'
import { drawCard, newDeck } from './api'

function GuessCard() {
    const [deckId, setDeckId] = useState(null)
    const [guess, setGuess] = useState({ value: "", suit: "" })
    const [card, setCard] = useState(null)
    const [result, setResult] = useState("")
    const [remaining, setRemaining] = useState(52)

    useEffect(() => {
        const initDeck = async () => {
            const data = await newDeck()
            if (data) {
                setDeckId(data.deck_id)
                setRemaining(data.remaining)
            }
        }
        initDeck()
    }, [])

    const handleGuess = async () => {
        if (!deckId || remaining === 0) return

        const data = await drawCard(deckId, 1)
        if (data && data.cards.length > 0) {
            const drawn = data.cards[0]
            setCard(drawn)
            setRemaining(data.remaining)

            const valueCorrect = guess.value.toUpperCase() === drawn.value.toUpperCase()
            const suitCorrect = guess.suit.toUpperCase() === drawn.suit.toUpperCase()

            if (valueCorrect && suitCorrect) setResult("PERFECT!")
            else if (valueCorrect) setResult("Value is correct but suit not")
            else if (suitCorrect) setResult("Suit is correct but not value")
            else setResult("None of them is true")
        }
    }
    return (
        <div className='guess-card-container'>
            <h1>Card Guess Game</h1>
            <p>Deck: {remaining} cards left </p>

            <div className="guess-inputs">

                <input
                    placeholder='Card Value'
                    value={guess.value}
                    type="text"
                    onChange={(e) => setGuess({ ...guess, value: e.target.value })} />
                <input type="text"
                    placeholder='Card Suit'
                    value={guess.suit}
                    onChange={(e) => setGuess({ ...guess, suit: e.target.value })}
                />
            </div>

            <button
                onClick={handleGuess}
                disabled={remaining === 0}
                className='guess-button'>
                {remaining === 0 ? "Deck is Empty" : "Guess"}
            </button>

            {card && (
                <div className="card-display">
                    <img src={card.image} alt="" />
                    <p> {card.value} of {card.suit} </p>
                </div>
            )}

            {result && <p className='result'> {result} </p>}

        </div>
    )
}

export default GuessCard