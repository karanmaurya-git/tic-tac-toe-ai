# 🎮 Tic-Tac-Toe AI

A modern **single-player Tic-Tac-Toe** game built with **React + Vite**, featuring **three AI difficulty levels**, animated gameplay, sound effects, confetti celebrations, persistent scoreboard, and an unbeatable **Minimax AI with Alpha-Beta Pruning**.

> Pure frontend application — no backend, no database, no APIs.

---

# ✨ Features

- 🎯 Three AI difficulty levels
  - Easy
  - Medium
  - Hard (Minimax + Alpha-Beta Pruning)

- 🎮 Choose your symbol
  - Play as **X**
  - Play as **O**

- 🧠 Intelligent AI opponent

- 🏆 Persistent Scoreboard
  - Wins
  - Losses
  - Draws

- 🔥 Win Streak Counter

- 🎉 Confetti celebration on victory

- 🔊 Sound effects

- 🔇 Mute / Unmute support

- 💾 LocalStorage support
  - Saves scores
  - Saves sound preference

- ✨ Smooth animations

- 🎨 Chalkboard-inspired UI

- 📱 Responsive design

---

# 🧠 AI Difficulty Levels

## 🟢 Easy

The AI simply chooses a **random empty cell**.

Perfect for beginners.

---

## 🟡 Medium

A rule-based AI that follows this priority:

1. Play a winning move
2. Block the player's winning move
3. Take the center
4. Take a corner
5. Pick any remaining cell

Provides a balanced challenge.

---

## 🔴 Hard

Uses the **Minimax Algorithm** enhanced with **Alpha-Beta Pruning**.

The AI:

- Simulates every possible future move
- Evaluates all game outcomes
- Chooses the mathematically optimal move

Result:

> **Impossible to beat.**

The best possible outcome for the player is a **draw**.

---

# 📂 Project Structure

```
tic-tac-toe-ai/
│
├── public/
│
├── src/
│   ├── ai.js              # AI algorithms & game logic
│   ├── App.jsx            # Main application
│   ├── App.css            # Styling
│   ├── Confetti.jsx       # Victory confetti component
│   ├── EndOverlay.jsx     # End game modal
│   ├── main.jsx           # React entry point
│   └── sounds.js          # Sound management
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

---

# 🚀 Getting Started

## 1. Clone the repository

```bash
git clone https://github.com/karanaurya-git/tic-tac-toe-ai.git
```

---

## 2. Navigate into the project

```bash
cd tic-tac-toe-ai
```

---

## 3. Install dependencies

```bash
npm install
```

---

## 4. Start the development server

```bash
npm run dev
```

---

## 5. Open in your browser

```
http://localhost:5173
```

---

# 🎮 How to Play

1. Choose your symbol (X or O).
2. Select the AI difficulty.
3. Take turns placing marks.
4. Get three in a row to win.
5. If the board fills without a winner, it's a draw.

---

# 🏆 Game Rules

- Three identical symbols in a row wins.
- Winning combinations:
  - Horizontal
  - Vertical
  - Diagonal
- If all cells are filled without a winner, the game ends in a draw.

---

# 🛠️ Built With

- React 18
- Vite 5
- JavaScript (ES6+)
- CSS3
- LocalStorage API

---

# 📌 Core Concepts Used

- React Hooks
  - useState
  - useEffect

- Component-Based Architecture

- Minimax Algorithm

- Alpha-Beta Pruning

- Recursive Search

- Game Tree Evaluation

- Local Storage Persistence

- Conditional Rendering

- Event Handling

---

# ⚙️ Performance

The Hard AI uses **Alpha-Beta Pruning**, significantly reducing unnecessary Minimax calculations while still guaranteeing the optimal move.

Benefits:

- Faster AI decisions
- Lower computation
- Unbeatable gameplay


# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 👨‍💻 Author

**Karan Maurya**

Aspiring Full Stack Developer passionate about building clean, scalable, and user-friendly web applications.

- GitHub: [@karanaurya-git](https://github.com/karanaurya-git)
- LinkedIn: [karan-maurya-4260b6293/](https://linkedin.com/in/karan-maurya-4260b6293/)

---

# ⭐ Show Your Support

If you enjoyed this project,

⭐ Star the repository

🍴 Fork it

🛠️ Contribute to it

It really helps!

---

## 📜 License

This project is licensed under the **MIT License**.

Feel free to use, modify, and distribute it for personal or commercial purposes.