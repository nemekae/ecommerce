import { useState } from "react";
  
const initialGameBoard = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];

export const GameBoard = () => {
    const [gameBoard, setGameBoard] = useState(initialGameBoard);
    function handlecellClick(rowIndex: number, colIndex: number) {
        const newGameBoard = [...gameBoard];
        newGameBoard[rowIndex][colIndex] = "X"; // For now, we will always place an "X" when a cell is clicked
        setGameBoard(newGameBoard);
    }

    return (
      <ol id="game-board">
        {gameBoard.map((row, rowIndex) => (
          <li key={rowIndex}>
            <ol>
              {row.map((symbol, colIndex) => (
                <li key={colIndex}>
                  <button onClick={() => handlecellClick(rowIndex, colIndex)}>
                    {symbol}
                  </button>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    );
};  