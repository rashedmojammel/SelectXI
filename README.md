# 🏏 BPL Player Auction App

A React-based cricket player auction application featuring Bangladesh Premier League (BPL) players. Users can browse available players, manage their coin balance, and build their dream team.

---

## 🚀 Live Demo

> Coming soon...

---

## 📸 Screenshots

> Add screenshots here after deployment.

---

## ✨ Features

- 🏏 Browse Bangladesh cricket players with stats and ratings
- 💰 Manage virtual coin balance to bid on players
- ✅ Select and track chosen players
- 📱 Fully responsive design with Tailwind CSS + DaisyUI
- ⚡ Fast and lightweight built with Vite

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| DaisyUI | UI Component Library |

---

## 📁 Project Structure

```
src/
├── assets/
│   ├── components/
│   │   ├── NavBar/
│   │   │   └── Navbar.jsx
│   │   ├── AvailablePlayer/
│   │   │   └── AvailablePlayer.jsx
│   │   └── SelectedPlayer/
│   │       └── SelectedPlayer.jsx
│   ├── logo.png
│   └── Dollar.png
├── App.jsx
├── App.css
├── index.css
└── main.jsx
public/
└── player.json
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/your-repo.git
   cd your-repo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 📊 Player Data

Player data is stored in `public/player.json` and includes:

- Player name & country
- Role (Batter, Bowler, All-rounder, Wicketkeeper)
- Batting style
- Rating (out of 100)
- Price in BDT

---

## 🙌 Acknowledgements

- Player images from [ESPNcricinfo](https://www.espncricinfo.com/)
- Player data based on Bangladesh national cricket team

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
