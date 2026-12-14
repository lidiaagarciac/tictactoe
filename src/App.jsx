import './App.css'
import Header from './Header';
import Board from './Board';
import {useState} from "react";

const PLAYERX = "Player 1 - Xs"
const PLAYER0 = "Player 2 - 0s"

function App() {
  const [turn, setTurn] = useState(PLAYERX);
  const [values, setValues] = useState([
    ["-","-","-"],
    ["-","-","-"],
    ["-","-","-"]
  ]);

  return (
    <div className="App">
      <h2>TicTacToe</h2>
      <Header turn={turn}/>
      <Board values={values}/>
    </div>
  )
}

export default App
