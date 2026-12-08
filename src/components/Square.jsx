import React from 'react';
import {useMemo, useCallback} from 'react';


function  squares({number}) {
const squares = useMemo(() => {
  return number*number;
}, [number]);
return <p>square: {squares}</p>
}
const Square = ({ value, onClick }) => {
  return (
    <button 
      className="square" 
      onClick={onClick}
      style={{
        width: '80px',
        height: '80px',
        fontSize: '24px',
        fontWeight: 'bold',
        cursor: 'pointer',
        border: '1px solid #999',
        backgroundColor: '#fff'
      }}
    >
      {value}
    </button>
  );
};

export default Square;