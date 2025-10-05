import { useState } from "react";
import "./App.css";

const initialDeck = [
  { id: 1, symbol: "🐱", matched: false, pairId: 1 },
  { id: 2, symbol: "🐱", matched: false, pairId: 1 },
  { id: 3, symbol: "🐶", matched: false, pairId: 2 },
  { id: 4, symbol: "🐶", matched: false, pairId: 2 },
  { id: 5, symbol: "🐸", matched: false, pairId: 3 },
  { id: 6, symbol: "🐸", matched: false, pairId: 3 },
  { id: 7, symbol: "🦊", matched: false, pairId: 4 },
  { id: 8, symbol: "🦊", matched: false, pairId: 4 },
  { id: 9, symbol: "🐼", matched: false, pairId: 5 },
  { id: 10, symbol: "🐼", matched: false, pairId: 5 },
  { id: 11, symbol: "🦁", matched: false, pairId: 6 },
  { id: 12, symbol: "🦁", matched: false, pairId: 6 },
  { id: 13, symbol: "🐵", matched: false, pairId: 7 },
  { id: 14, symbol: "🐵", matched: false, pairId: 7 },
  { id: 15, symbol: "🐰", matched: false, pairId: 8 },
  { id: 16, symbol: "🐰", matched: false, pairId: 8 },
];

function App() {
  const shuffledDeck = [...initialDeck]
    .sort(() => Math.random() - 0.5)
    .map((card) => ({ ...card, id: card.id }));

  const [deck, setDeck] = useState(shuffledDeck);
  const [flipped, setFlipped] = useState([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [moves, setMoves] = useState(0);
  const [hasWon, setHasWon] = useState(false);

  return (
    <>
      <h1>Memory Game</h1>
      <div className="grid">
        {deck.map((card) => {
          <div id={card.id} className="card">
            <p>
              {card.matched || flipped.includes(card.id) ? card.symbol : "❓"}
            </p>
          </div>;
        })}
      </div>
      <p>Your moves {moves}</p>
    </>
  );
}

export default App;
