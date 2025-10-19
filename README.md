# YOMIH-like Fighting Game Prototype

This project is a web-based, turn-based fighting game prototype inspired by the mechanics of "Your Only Move Is HUSTLE" (YOMIH). It features simultaneous turn planning, where players choose their actions in secret, followed by a real-time execution phase where the consequences of their decisions unfold. The game is built with React, TypeScript, and the HTML5 Canvas API.

## Table of Contents

- [Features](#features)
- [Getting Started](#getting-started)
- [How to Play](#how-to-play)
- [Game Mechanics](#game-mechanics)
- [Development](#development)

## Features

- **Simultaneous Turn-Based Strategy**: Plan your moves in a 10-second planning phase and watch them execute in a 3-second real-time phase.
- **Minimalist Stick Figure Art Style**: A clean and simple aesthetic that focuses on the gameplay.
- **Core Fighting Game Mechanics**: Features hit detection, damage, hitstun, knockback, and more.
- **Resource Management**: Manage your Super Meter, Burst Meter, and Free Cancels to gain an advantage.
- **Directional Influence (DI)**: A defensive mechanic that allows you to alter your trajectory when hit to escape combos.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) package manager

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/yomih-like-fighting-game.git
    cd yomih-like-fighting-game
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Start the development server:**
    ```bash
    pnpm dev
    ```

4.  Open your browser and navigate to `http://localhost:5173`.

## How to Play

The game is played in rounds, with each round consisting of three phases:

1.  **Planning Phase (10 seconds)**: Both players choose a move and a Directional Influence (DI) input. You cannot see your opponent's choices.
2.  **Execution Phase (3 seconds)**: The chosen moves are executed in real-time. This is where hits are landed, damage is dealt, and the game state changes.
3.  **Resolution Phase (1 second)**: A brief pause to see the outcome of the turn before the next planning phase begins.

The goal is to reduce your opponent's health to zero.

## Game Mechanics

### Core Actions

-   **Attacks**: `Light Punch`, `Medium Punch`, and `Heavy Punch` with varying speeds, damage, and recovery times.
-   **Movement**: `Move Forward` and `Move Backward` to control your spacing.
-   **Defense**: `Block` to defend against attacks and `Burst` to escape combos.

### Resources

-   **Health**: Your life force. When it reaches zero, you lose.
-   **Super Meter**: Builds up as you deal and take damage. Used for powerful super moves.
-   **Burst Meter**: A defensive resource that allows you to use the `Burst` mechanic to escape a combo.
-   **Free Cancels**: A limited resource that allows you to cancel a move and choose a different one.

### Directional Influence (DI)

When you are hit, you can influence your knockback trajectory by setting a DI input during the planning phase. This is a key defensive tool for escaping long combos and surviving longer.

## Development

This project is built with the following technologies:

-   **[React](https://react.dev/)**: A JavaScript library for building user interfaces.
-   **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript.
-   **[Vite](https://vitejs.dev/)**: A fast build tool and development server.
-   **[HTML5 Canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)**: Used for rendering the game.

### Project Structure

```
.
├── public/
├── src/
│   ├── components/
│   ├── contexts/
│   ├── pages/
│   │   ├── Game.tsx
│   │   └── Home.tsx
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── README.md
```

### Contributing

Contributions are welcome! If you'd like to contribute, please fork the repository and create a pull request.
