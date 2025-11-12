import { useState } from 'react';
import './App.css';
import logo from './assets/logo.png';
import Player from './player';
import Gameboard from './gameboard';
import { WinnigComb } from './winning';
import Gameover from './gameover';

var initialboard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
]

function App() {
  const [playername, setPlayerName] = useState({ X: 'player1', O: 'player2' });
  // const [activeplayer,setactiveplayer]=useState('X');
  const [gameTurns, setGameTurns] = useState([]);
  const [gameboard, setGameboard] = useState(initialboard);
  const [activeplayer, setactiveplayer] = useState('X');
  let winner; 

  for (var i of gameTurns) {
    const { sqaure, player } = i;
    const { row, col } = sqaure;
    gameboard[row][col] = player;
  }

  for (var i of WinnigComb) {
    var first = gameboard[i[0].row][i[0].col];
    // console.log(first);
    var second = gameboard[i[1].row][i[1].col];
    // console.log(second);
    var third = gameboard[i[2].row][i[2].col];
    // console.log(third);
    if (first && first == second && first == third) {
      winner = playername[first];
    }
  }

  function handleinputchange(newgame, symbol) {
    setPlayerName((editing) => { return { ...editing, [symbol]: newgame } })
  }

  function updateturns(rowIndex, colIndex) {
    setactiveplayer((active) => { return active == 'X' ? 'O' : 'X' });
    setGameTurns((prevturns) => {

      return [...prevturns, { sqaure: { row: rowIndex, col: colIndex }, player: activeplayer }];
    })
  }

  var draw = gameTurns.length == 9 && !winner;
  return (
    <>
      <img src={logo} alt="" height="150px" width="150px" />
      <h1>Tic Tac Toe {playername.X} {playername.O} </h1>
      <ul type="none" className='player'>
        <Player name={playername.X} symbol='X' onchange={handleinputchange}
          active={activeplayer == 'X' ? true : false} />
        <Player name={playername.O} symbol='O' onchange={handleinputchange}
          active={activeplayer == 'O' ? true : false} />
      </ul>
      {/* update={updateplayer} */}
      <Gameboard active={activeplayer} board={gameboard}
        updateturns={updateturns} />
      {/* turns={gameTurns}  */}
      {(winner || draw) ? <Gameover winner={winner} /> : ''}
    </>
  )
}

export default App