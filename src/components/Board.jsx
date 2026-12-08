import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { makeMove, resetGame } from '../feature/gameSlice';
import Square from './Square';

const Board = () => {
  const { board, isXNext, winner } = useSelector((state) => state.game);
  const dispatch = useDispatch();

  const isDraw = !winner && board.every((square) => square !== null);

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "It's a Draw!";
  } else {
    status = `Next Player: ${isXNext ? 'X' : 'O'}`;
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <h2>{status}</h2>
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 80px)',
          gap: '2px',
          justifyContent: 'center',
          marginBottom: '20px'
        }}
      >
        {board.map((value, index) => (
          <Square 
            key={index} 
            value={value} 
            onClick={() => dispatch(makeMove(index))} 
          />
        ))}
      </div>
      <button 
        onClick={() => dispatch(resetGame())}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        Reset Game
      </button>
    </div>
  );
};

export default Board;