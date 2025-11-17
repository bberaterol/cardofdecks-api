import React, { useEffect, useState } from "react"
import { newDeck, drawCard } from "./api"


const CardRPG = () => {
    const [deckId, setDeckId] = useState(null)
    const [playerCard, setPlayerCard] = useState(null)
    const [enemyCard, setEnemyCard] = useState(null)
    const [playerHP, setPlayerHP] = useState(100)
    const [enemyHP, setEnemyHP] = useState(100)
    const [message, setMessage] = useState("Ready to fight?")
    const [gameOver, setGameOver] = useState(false)
    const [damageEffect, setDamageEffect] = useState("")
    const [started, setStarted] = useState(false)

    useEffect(() => {
        const fetchDeck = async () => {
            const deck = await newDeck()
            if (deck) setDeckId(deck.deck_id)
        }
        fetchDeck()
    }, [])

    const cardValue = (value) => {
        const map = { JACK: 11, QUEEN: 12, KING: 13, ACE: 14 }
        return map[value] || parseInt(value)
    }

    const handleDraw = async () => {
    if (gameOver || !deckId) return

    setStarted(true)

    
    let playerData = await drawCard(deckId)
    if (!playerData || playerData.remaining === 0) {
        const newDeckData = await newDeck()
        setDeckId(newDeckData.deck_id)
        playerData = await drawCard(newDeckData.deck_id)
    }

    let enemyData = await drawCard(deckId)
    if (!enemyData || enemyData.remaining === 0) {
        const newDeckData = await newDeck()
        setDeckId(newDeckData.deck_id)
        enemyData = await drawCard(newDeckData.deck_id)
    }

    const pCard = playerData.cards[0]
    const eCard = enemyData.cards[0]

    setPlayerCard(pCard)
    setEnemyCard(eCard)

    const pValue = cardValue(pCard.value)
    const eValue = cardValue(eCard.value)

    if (pValue > eValue) {
        const dmg = pValue - eValue
        setEnemyHP((prev) => {
            const newHP = Math.max(prev - dmg, 0)
            if (newHP === 0) {
                setGameOver(true)
                setMessage("🏆 You Win!")
            }
            return newHP
        })
        setMessage(`💥 Your card was stronger! ${dmg} damage given!`)
        setDamageEffect("enemy-hit")
    } else if (eValue > pValue) {
        const dmg = eValue - pValue
        setPlayerHP((prev) => {
            const newHP = Math.max(prev - dmg, 0)
            if (newHP === 0) {
                setGameOver(true)
                setMessage("💀 You Lose!")
            }
            return newHP
        })
        setMessage(`⚔️ Opponent was stronger! ${dmg} damage taken!`)
        setDamageEffect("player-hit")
    } else {
        setMessage("🤝 Equal!")
    }

    
    setTimeout(() => setDamageEffect(""), 800)
}



    const resetGame = async () => {
        const deck = await newDeck()
        setDeckId(deck.deck_id)
        setPlayerHP(100)
        setEnemyHP(100)
        setPlayerCard(null)
        setEnemyCard(null)
        setMessage("Ready to fight?")
        setGameOver(false)
        setDamageEffect("")
        setStarted(false)
    }

    const hpStyle = (hp) => ({
        width: `${hp}%`,
        background: hp > 60 ? "#4CAF50" : hp > 30 ? "#FFC107" : "#F44336",
    })

    return (
        <div className="rpg-container">
            <h1>🃏 Mini RPG Card Battle</h1>

            
            <div className="hp-bars">
                <div className={`hp-box ${damageEffect === "player-hit" ? "shake red" : ""}`}>
                    <div className="hp-label">🧙‍♂️ You</div>
                    <div className="hp-bar">
                        <div className="hp-fill" style={hpStyle(playerHP)}></div>
                    </div>
                    <span>{playerHP} HP</span>
                </div>

                <div className={`hp-box ${damageEffect === "enemy-hit" ? "shake red" : ""}`}>
                    <div className="hp-label">👾 Enemy</div>
                    <div className="hp-bar">
                        <div className="hp-fill" style={hpStyle(enemyHP)}></div>
                    </div>
                    <span>{enemyHP} HP</span>
                </div>
            </div>

       
            {!started && (
                <>
                    <p className="message">{message}</p>
                    <button onClick={handleDraw} className="btn">Draw a card</button>
                </>
            )}

            {started && (
                <>
                    <div className="cards">
                        <div className="card-slot">
                            <h3>Your card</h3>
                            <img src={playerCard?.image} alt="player card" />
                        </div>

                        <div className="card-slot">
                            <h3>Enemy card</h3>
                            <img src={enemyCard?.image} alt="enemy card" />
                        </div>
                    </div>

                    <p className="message">{message}</p>

                    {gameOver ? (
                        <button onClick={resetGame} className="btn">🔄 Restart</button>
                    ) : (
                        <button onClick={handleDraw} className="btn">Draw a card</button>
                    )}
                </>
            )}
        </div>
    )
}

export default CardRPG