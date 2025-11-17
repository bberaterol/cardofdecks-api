import React, { useEffect, useState } from 'react'
import { drawCard, newDeck } from './api'

function DrawCard() {
    const [deckId, setDeckId] = useState(null)
    const [card, setCard] = useState(null)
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

    const handleDraw = async () => {
        if (!deckId || remaining === 0) return
        const data = await drawCard(deckId, 1)
        if (data && data.cards.length > 0) {
            setCard(data.cards[0])
            setRemaining(data.remaining)
        }
    }

    return (
        <div className='draw-card-container'>
            <h1>Basic Card Draw</h1>
            <p>Deck: {remaining} cards left </p>
            <button
                onClick={handleDraw}
                disabled={remaining === 0}
                className='draw-button'
            >
                {remaining === 0 ? "Deck is Empty" : "Draw a Card"}
            </button>


            {card && (
                <div className="card-display">
                    <img src={card.image} />
                    <p>  {card.value} of {card.suit} </p>
                </div>
            )}
        </div>
    )
}

export default DrawCard