import React from 'react';
import Board from './components/Board';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'Arial, sans-serif' }}>
      <h1>Tic-Tac-Toe with Redux</h1>
      <Board />
    </div>
  );
}

export default App;