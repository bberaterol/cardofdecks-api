const BASE_URL = "https://deckofcardsapi.com/api/deck"

export const newDeck = async () => {
    try {
        const res = await fetch(`${BASE_URL}/new/shuffle/?deck_count=1`)
        const data = await res.json()
        return data
    } catch (error) {
        console.error("An error occurred while creating a new deck")
        return null
    }
}

export const drawCard = async (deckId, count = 1) => {
    try {
        const res = await fetch(`${BASE_URL}/${deckId}/draw/?count=${count}`)
        const data = await res.json()
        return data
    } catch (error) {
        console.error("An error occured while drawing a card", error)
        return null
    }
}


