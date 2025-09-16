import React from "react";

export default function Status({ winner, isXNext, isDraw }) {
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "It's a Draw!";
  } else {
    status = `Next player: ${isXNext ? "X" : "O"}`;
  }

  return <div className="status">{status}</div>;
}
