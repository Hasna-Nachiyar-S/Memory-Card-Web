import { Card } from "../components/Card";
import { GameHeader } from "../components/GameHeader";
import { WinMessage } from "../components/WinMessage";
import { useParams } from "react-router-dom";
import { UseGameLogic } from "../UseGameLogic";
import { useNavigate } from "react-router-dom";

function Game() {
  const baseValues = ["🦁", "🐯", "🦒", "🦝", "🐮", "🐻‍❄️", "🐼", "🦄","🦍","🦊"];
  const navigate = useNavigate();
  const { difficulty } = useParams();

  let selected;

  if (difficulty === "easy") {
    selected = baseValues.slice(0, 6);
  } else if (difficulty === "medium") {
    selected = baseValues.slice(0, 8);
  } else {
    selected = baseValues;
  }

  const cardValues = [...selected, ...selected];

  const {
    cards,
    score,
    moves,
    handleCardClick,
    initializeGame,
    isGameComplete,
  } = UseGameLogic(cardValues,difficulty);

  return (
    <div className="app">
      {isGameComplete && <WinMessage moves={moves} />}

      <GameHeader score={score} moves={moves} onReset={() => navigate("/")} />
      {cards.length > 0 && (
        <div className={`cards-grid ${difficulty}`}>
          {cards.map((card) => (
            <Card key={card.id} card={card} onClick={handleCardClick} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Game;
