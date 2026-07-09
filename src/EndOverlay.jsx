import Confetti from "./Confetti.jsx";

const WIN_MESSAGES = {
  easy: ["You win! 🎉", "Nicely played."],
  medium: ["You win! 🎉", "That AI actually had to think — well played."],
  hard: ["You win! 🎉", "Wait — that shouldn't be possible on Hard. Nice find!"],
};

const LOSE_MESSAGES = {
  easy: ["AI wins", "Even the random one got you this time."],
  medium: ["AI wins", "It saw that one coming. Try again?"],
  hard: ["AI wins", "Hard mode plays perfectly — losing or drawing is expected here."],
};

const DRAW_MESSAGES = {
  easy: ["Draw", "Nobody wins this round."],
  medium: ["Draw", "Solid defensive game from both sides."],
  hard: ["Draw", "A draw against Hard mode is the best possible outcome. Well played."],
};

export default function EndOverlay({ status, difficulty, streak, onPlayAgain }) {
  if (status === "playing") return null;

  let title, subtitle;
  if (status === "won") [title, subtitle] = WIN_MESSAGES[difficulty] ?? WIN_MESSAGES.medium;
  else if (status === "lost") [title, subtitle] = LOSE_MESSAGES[difficulty] ?? LOSE_MESSAGES.medium;
  else [title, subtitle] = DRAW_MESSAGES[difficulty] ?? DRAW_MESSAGES.medium;

  return (
    <div className="overlay-backdrop">
      {status === "won" && <Confetti />}
      <div className={`overlay-card overlay-${status}`}>
        <h2 className="overlay-title">{title}</h2>
        <p className="overlay-subtitle">{subtitle}</p>
        {status === "won" && streak >= 2 && (
          <p className="overlay-streak">🔥 {streak} wins in a row</p>
        )}
        <button className="overlay-btn" onClick={onPlayAgain} autoFocus>
          Play again
        </button>
      </div>
    </div>
  );
}
