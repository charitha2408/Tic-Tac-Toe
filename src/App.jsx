import React, { useState } from "react";
import Board from "./components/Board.jsx";
import Status from "./components/Status.jsx";
import "./styles.css";

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((sq) => sq !== null);

  const handleClick = (index) => {
    if (squares[index] || winner || isDraw) return; // stop further moves

    const newSquares = squares.slice();
    newSquares[index] = isXNext ? "X" : "O";
    setSquares(newSquares);
    setIsXNext(!isXNext);
  };

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>
      <Status winner={winner} isXNext={isXNext} isDraw={isDraw} />
      <Board squares={squares} onClick={handleClick} />
      <button className="reset" onClick={() => setSquares(Array(9).fill(null))}>
        Reset
      </button>
    </div>
  );
}

// Winner logic
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
