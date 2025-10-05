import { useState, useEffect } from "react";
import "./App.css";

const initialDeck = [
  { id: 1, symbol: "🐱", pairId: 1 },
  { id: 2, symbol: "🐱", pairId: 1 },
  { id: 3, symbol: "🐶", pairId: 2 },
  { id: 4, symbol: "🐶", pairId: 2 },
  { id: 5, symbol: "🐸", pairId: 3 },
  { id: 6, symbol: "🐸", pairId: 3 },
  { id: 7, symbol: "🦊", pairId: 4 },
  { id: 8, symbol: "🦊", pairId: 4 },
  { id: 9, symbol: "🐼", pairId: 5 },
  { id: 10, symbol: "🐼", pairId: 5 },
  { id: 11, symbol: "🦁", pairId: 6 },
  { id: 12, symbol: "🦁", pairId: 6 },
  { id: 13, symbol: "🐵", pairId: 7 },
  { id: 14, symbol: "🐵", pairId: 7 },
  { id: 15, symbol: "🐰", pairId: 8 },
  { id: 16, symbol: "🐰", pairId: 8 },
];

function App() {
  const restartGame = () => {
    const reshuffledDeck = [...initialDeck]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: card.id }));
    setDeck(reshuffledDeck);
    setFlipped([]);
    setMatchedPairs([]);
    setMoves(0);
    setHasWon(false);
  };

  const shuffledDeck = [...initialDeck]
    .sort(() => Math.random() - 0.5)
    .map((card) => ({ ...card, id: card.id }));

  const [deck, setDeck] = useState(shuffledDeck);
  const [flipped, setFlipped] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);
  const [hasWon, setHasWon] = useState(false);

  const flipCard = (card) => {
    if (flipped.length === 2) return;
    setMoves((moves) => moves + 1);
    if (flipped.length < 2) {
      setFlipped((prev) => [...prev, card]);
    }
  };

  useEffect(() => {
    if (flipped.length !== 2) return;

    const [first, second] = flipped;

    if (first.pairId === second.pairId) {
      // if they match: mark as matched & clear flipped
      setMatchedPairs((prev) => [...prev, first, second]);
      setFlipped([]);
    } else {
      // if no match: flip back after a short delay
      const t = setTimeout(() => {
        setFlipped([]);
      }, 1000);

      return () => clearTimeout(t);
    }
  }, [flipped]);

  useEffect(() => {
    if (matchedPairs.length === deck.length) {
      const t = setTimeout(() => {
        setHasWon(true);
      }, 1000);
    }
  }, [matchedPairs]);

  return (
    <>
      <h1>Memory Game</h1>
      {hasWon ? (
        <div>
          <h2> You needed {moves} moves 👏🤓 Are you proud of yourself?</h2>
          <button onClick={() => restartGame()}>Restart Game</button>
        </div>
      ) : (
        <div>
          <div className="grid">
            {deck.map((card) => {
              return (
                <div
                  id={card.id}
                  className="card"
                  onClick={() => flipCard(card)}
                >
                  <p className="symbol">
                    {matchedPairs.includes(card) || flipped.includes(card)
                      ? card.symbol
                      : "❓"}
                  </p>
                </div>
              );
            })}
          </div>
          <p>Your moves {moves}</p>
        </div>
      )}
    </>
  );
}

export default App;
