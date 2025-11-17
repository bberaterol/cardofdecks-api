import { Link } from "react-router-dom";
import tarotcard from '../img/tarot-card.png'
import blackjackcard from '../img/game.png'
import cardguesscard from '../img/ace.png'
import memorycard from '../img/mental-health.png'
import basiccard from '../img/playing-card.png'
import jokercard from '../img/joker.png'



function HomePage() {
    const games = [
        { name: "Basic Card Draw", path: "/draw-card", desc: "Draw a card and see.", image: basiccard },
        { name: "Card Guess Game", path: "/guess-card", desc: "Guess the next card.", image: cardguesscard },
        { name: "Blackjack (21)", path: "/blackjack", desc: "Reach to 21,win without exceeding!", image: blackjackcard },
        { name: "Memory Game", path: "/memory", desc: "Match the cards,test your memory.", image: memorycard },
        { name: "Fortune / Tarot", path: "/tarot", desc: "Predict your future.", image: tarotcard },
        { name: "Card Battle", path: "/card-rpg", desc: "Let the cards fight!", image: jokercard }
    ];

    return (
        <div className="home-container">
            <h1 className="home-title">Card Game Center</h1>
            <p className="home-subtitle">Pick a game and start now!</p>

            <div className="game-grid">
                {games.map((game, index) => (
                    <Link key={index} to={game.path} className="game-card">

                        <img src={game.image} alt={game.name} className="game-icon" />
                        <h2>{game.name}</h2>
                        <p>{game.desc}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default HomePage;
