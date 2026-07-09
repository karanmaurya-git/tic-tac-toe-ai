import { useState, useEffect, useCallback, useRef } from "react";
import { getWinner, getWinningLine, getBestMove } from "./ai.js";
import { playWinChime, playLoseChime, playDrawChime, setMuted } from "./sounds.js";
import EndOverlay from "./EndOverlay.jsx";

const EMPTY_BOARD = Array(9).fill(null);

const DIFFICULTIES = [
  { id: "easy", label: "Easy", sub: "Chalk thrown blindly" },
  { id: "medium", label: "Medium", sub: "Knows the rules" },
  { id: "hard", label: "Hard", sub: "Cannot be beaten" },
];

function loadScores() {
  try {
    const raw = localStorage.getItem("ttt-scores");
    return raw
      ? JSON.parse(raw)
      : { wins: 0, losses: 0, draws: 0, streak: 0 };
  } catch {
    return { wins: 0, losses: 0, draws: 0, streak: 0 };
  }
}

export default function App() {
  const [difficulty, setDifficulty] = useState("medium");
  const [humanSymbol, setHumanSymbol] = useState("X");
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [status, setStatus] = useState("playing"); // playing | won | lost | draw
  const [scores, setScores] = useState(loadScores);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [muted, setMutedState] = useState(() => {
    try {
      return localStorage.getItem("ttt-muted") === "true";
    } catch {
      return false;
    }
  });
  const boardRef = useRef(board);
  boardRef.current = board;

  const aiSymbol = humanSymbol === "X" ? "O" : "X";
  // X always moves first in tic-tac-toe.
  const humanGoesFirst = humanSymbol === "X";

  useEffect(() => {
    localStorage.setItem("ttt-scores", JSON.stringify(scores));
  }, [scores]);

  useEffect(() => {
    setMuted(muted);
    try {
      localStorage.setItem("ttt-muted", String(muted));
    } catch {
      // ignore storage errors (e.g. private browsing)
    }
  }, [muted]);

  const resetBoard = useCallback(
    (newHumanSymbol = humanSymbol) => {
      setBoard(EMPTY_BOARD);
      setStatus("playing");
      setIsAiThinking(false);
      // If the AI goes first (human chose O), let it make the opening move.
      if (newHumanSymbol !== "X") {
        setIsAiThinking(true);
      }
    },
    [humanSymbol]
  );

  // Handle the AI's turn whenever it becomes relevant.
  useEffect(() => {
    if (status !== "playing") return;

    const filled = board.filter((c) => c !== null).length;
    const isAiTurn = humanGoesFirst ? filled % 2 === 1 : filled % 2 === 0;

    if (!isAiTurn) return;

    setIsAiThinking(true);
    const thinkTime = difficulty === "hard" ? 500 : 350;
    const timer = setTimeout(() => {
      const currentBoard = boardRef.current;
      const winnerNow = getWinner(currentBoard);
      if (winnerNow) return;

      const move = getBestMove(currentBoard, difficulty, aiSymbol, humanSymbol);
      if (move === null || move === undefined) return;

      const nextBoard = [...currentBoard];
      nextBoard[move] = aiSymbol;
      setBoard(nextBoard);
      setIsAiThinking(false);

      const result = getWinner(nextBoard);
      if (result === aiSymbol) {
        setStatus("lost");
        playLoseChime();
        setScores((s) => ({ ...s, losses: s.losses + 1, streak: 0 }));
      } else if (result === "draw") {
        setStatus("draw");
        playDrawChime();
        setScores((s) => ({ ...s, draws: s.draws + 1, streak: 0 }));
      }
    }, thinkTime);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, status, difficulty, aiSymbol, humanSymbol, humanGoesFirst]);

  function handleCellClick(index) {
    if (status !== "playing" || isAiThinking || board[index] !== null) return;

    const filled = board.filter((c) => c !== null).length;
    const isHumanTurn = humanGoesFirst ? filled % 2 === 0 : filled % 2 === 1;
    if (!isHumanTurn) return;

    const nextBoard = [...board];
    nextBoard[index] = humanSymbol;
    setBoard(nextBoard);

    const result = getWinner(nextBoard);
    if (result === humanSymbol) {
      setStatus("won");
      playWinChime();
      setScores((s) => ({ ...s, wins: s.wins + 1, streak: s.streak + 1 }));
    } else if (result === "draw") {
      setStatus("draw");
      playDrawChime();
      setScores((s) => ({ ...s, draws: s.draws + 1, streak: 0 }));
    }
  }

  function handleSymbolChange(symbol) {
    setHumanSymbol(symbol);
    resetBoard(symbol);
  }

  function handleDifficultyChange(id) {
    setDifficulty(id);
    resetBoard();
  }

  const winningLine = getWinningLine(board);

  let statusText = "Your move";
  if (status === "won") statusText = "You win";
  else if (status === "lost") statusText = "AI wins";
  else if (status === "draw") statusText = "Draw";
  else if (isAiThinking) statusText = "AI is thinking…";

  return (
    <div className="page">
      <div className="board-wrap">
        <header className="header">
          <button
            className="mute-btn"
            onClick={() => setMutedState((m) => !m)}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            title={muted ? "Click to unmute" : "Click to mute"}
          >
            <SpeakerIcon muted={muted} />
          </button>
          <h1>Tic-Tac-Toe</h1>
          <p className="subtitle">You vs. the chalkboard</p>
        </header>

        <section className="controls">
          <div className="control-group">
            <span className="control-label">Difficulty</span>
            <div className="pill-row">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d.id}
                  className={`pill ${difficulty === d.id ? "pill-active" : ""}`}
                  onClick={() => handleDifficultyChange(d.id)}
                  title={d.sub}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">Play as</span>
            <div className="pill-row">
              <button
                className={`pill ${humanSymbol === "X" ? "pill-active" : ""}`}
                onClick={() => handleSymbolChange("X")}
              >
                X (first)
              </button>
              <button
                className={`pill ${humanSymbol === "O" ? "pill-active" : ""}`}
                onClick={() => handleSymbolChange("O")}
              >
                O (second)
              </button>
            </div>
          </div>
        </section>

        <div className={`status-line status-${status}`}>{statusText}</div>

        <div className="board" data-thinking={isAiThinking}>
          {board.map((cell, i) => (
            <button
              key={i}
              className="cell"
              onClick={() => handleCellClick(i)}
              disabled={status !== "playing" || cell !== null}
              aria-label={`Cell ${i + 1}${cell ? `, ${cell}` : ", empty"}`}
            >
              {cell === "X" && <Mark type="X" />}
              {cell === "O" && <Mark type="O" />}
            </button>
          ))}

          {winningLine && <WinLine line={winningLine} />}
        </div>

        <div className="footer-row">
          <div className="scoreboard">
            <Score label="Wins" value={scores.wins} />
            <Score label="Losses" value={scores.losses} />
            <Score label="Draws" value={scores.draws} />
          </div>
          <button className="reset-btn" onClick={() => resetBoard()}>
            New game
          </button>
        </div>
      </div>

      <EndOverlay
        status={status}
        difficulty={difficulty}
        streak={scores.streak}
        onPlayAgain={() => resetBoard()}
      />
    </div>
  );
}

function Score({ label, value }) {
  return (
    <div className="score">
      <span className="score-value">{value}</span>
      <span className="score-label">{label}</span>
    </div>
  );
}

function SpeakerIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" className="speaker-icon" aria-hidden="true">
      <path
        d="M3 9.5v5h3.5l5 4V5.5l-5 4H3z"
        fill="currentColor"
      />
      {muted ? (
        <line
          x1="21"
          y1="4"
          x2="4"
          y2="20"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M14.5 9a4 4 0 0 1 0 6" />
          <path d="M17 6.5a8 8 0 0 1 0 11" />
        </g>
      )}
    </svg>
  );
}

function Mark({ type }) {
  const wobble = ((type === "X" ? 3 : -2) + (Math.random() * 4 - 2)).toFixed(1);
  if (type === "X") {
    return (
      <svg viewBox="0 0 100 100" className="mark mark-x" style={{ "--wobble": `${wobble}deg` }}>
        <line x1="18" y1="18" x2="82" y2="82" className="mark-stroke" />
        <line x1="82" y1="18" x2="18" y2="82" className="mark-stroke mark-stroke-delay" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="mark mark-o" style={{ "--wobble": `${wobble}deg` }}>
      <circle cx="50" cy="50" r="32" className="mark-stroke" />
    </svg>
  );
}

function WinLine({ line }) {
  const centers = [
    [16.6, 16.6], [50, 16.6], [83.3, 16.6],
    [16.6, 50], [50, 50], [83.3, 50],
    [16.6, 83.3], [50, 83.3], [83.3, 83.3],
  ];
  const [x1, y1] = centers[line[0]];
  const [x2, y2] = centers[line[2]];

  return (
    <svg viewBox="0 0 100 100" className="win-line-svg">
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="win-line" />
    </svg>
  );
}
