import React, { useState } from "react";
import "./App.css";

function App() {
  const [scores, setScores] = useState([0, 0]);
  const [currentScore, setCurrentScore] = useState(0);
  const [activePlayer, setActivePlayer] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [dice, setDice] = useState(null);

  const init = () => {
    setScores([0, 0]);
    setCurrentScore(0);
    setActivePlayer(0);
    setPlaying(true);
    setDice(null);
  };

  const switchPlayer = () => {
    setCurrentScore(0);
    setActivePlayer(activePlayer === 0 ? 1 : 0);
  };

  const rollDice = () => {
    if (playing) {
      const roll = Math.floor(Math.random() * 6) + 1;
      setDice(roll);

      if (roll !== 1) {
        setCurrentScore(currentScore + roll);
      } else {
        switchPlayer();
      }
    }
  };

  const holdScore = () => {
    if (playing) {
      const newScores = [...scores];
      newScores[activePlayer] += currentScore;
      setScores(newScores);

      if (newScores[activePlayer] >= 100) {
        setPlaying(false);
        setDice(null);
      } else {
        switchPlayer();
      }
    }
  };

  return (
    <main>
      {[0, 1].map((player) => (
        <section
          key={player}
          className={`player player--${player} ${
            activePlayer === player ? "player--active" : ""
          } ${!playing && activePlayer === player ? "player--winner" : ""}`}
        >
          <h2 className="name">Player {player + 1}</h2>
          <p className="score">{scores[player]}</p>
          <div className="current">
            <p className="current-label">Current</p>
            <p className="current-score">
              {activePlayer === player ? currentScore : 0}
            </p>
          </div>
        </section>
      ))}

      {dice && (
        <img src={`dice-${dice}.png`} alt="Playing dice" className="dice" />
      )}
      <button className="btn btn--new" onClick={init}>
        🔄 New game
      </button>
      <button className="btn btn--roll" onClick={rollDice}>
        🎲 Roll dice
      </button>
      <button className="btn btn--hold" onClick={holdScore}>
        📥 Hold
      </button>
    </main>
  );
}

export default App;
