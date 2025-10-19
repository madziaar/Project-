# Developer Guide: YOMIH-like Turn-Based Fighting Game Prototype

**Author**: Manus AI  
**Date**: October 19, 2025  
**Version**: 1.0

## Table of Contents

1. [Project Overview](#project-overview)
2. [Getting Started](#getting-started)
3. [Architecture](#architecture)
4. [Game Loop](#game-loop)
5. [Core Mechanics Implementation](#core-mechanics-implementation)
6. [Extending the Game](#extending-the-game)
7. [Debugging & Troubleshooting](#debugging--troubleshooting)

## Project Overview

This is a web-based prototype of a turn-based fighting game inspired by "Your Only Move Is HUSTLE" (YOMIH). The game features simultaneous turn planning, where both players select their actions without knowing the opponent's choice, followed by a real-time execution phase that plays out the results. The prototype is built using React 19, TypeScript, and HTML5 Canvas for rendering.

### Key Features

- **Turn-Based Planning**: Players have 10 seconds to select their move and Directional Influence (DI) input during the Planning Phase.
- **Real-Time Execution**: Selected moves are executed in real-time during the Execution Phase (3 seconds).
- **Stick Figure Rendering**: Simple, clear character representation using Canvas API.
- **Core Mechanics**: Hit detection, hitstun, knockback, health/meter management, and basic DI system.
- **Responsive UI**: Control panels for each player with move selection and DI input sliders.

## Getting Started

### Prerequisites

- Node.js 22.13.0 or higher
- pnpm package manager
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Navigate to the project directory:
   ```bash
   cd yomih-fighting-game
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

### Project Structure

```
yomih-fighting-game/
├── client/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx     # Landing page
│   │   │   └── Game.tsx     # Main game component
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # React contexts (theming, etc.)
│   │   ├── lib/             # Utility functions
│   │   ├── App.tsx          # Main app component with routing
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles
│   └── package.json
├── server/                  # Placeholder for backend (not used in static version)
├── shared/                  # Placeholder for shared types
└── README.md
```

## Architecture

### Component Hierarchy

```
App (Router)
├── Home (Landing page)
└── Game (Main game component)
    ├── Canvas (Game rendering)
    ├── Player 1 Controls
    │   ├── Move Selection
    │   └── DI Input
    └── Player 2 Controls
        ├── Move Selection
        └── DI Input
```

### Game State Structure

The game maintains a centralized state object (`GameState`) that contains:

```typescript
interface GameState {
  phase: 'planning' | 'execution' | 'resolution';
  phaseTimer: number;
  players: [Character, Character];
  frameCount: number;
}

interface Character {
  id: string;
  name: string;
  position: Position;
  health: number;
  maxHealth: number;
  superMeter: number;
  burstMeter: number;
  freeCancels: number;
  maxFreeCancels: number;
  inHitstun: boolean;
  hitstunRemaining: number;
  knockbackVelocity: Position;
  diInput: Position;
  selectedMove: Move | null;
  moveFrame: number;
  facingRight: boolean;
}
```

## Game Loop

The game operates on a 60 FPS loop, divided into three distinct phases:

### Phase 1: Planning (10 seconds)

During this phase, players can select their move and adjust their DI input. The UI displays:

- Available moves (Light Punch, Medium Punch, Heavy Punch, Movement, Block, Burst)
- Current DI input values
- Countdown timer

**Key Logic**:
- Players can change their selection at any time.
- When the timer reaches zero, the phase automatically transitions to Execution.

### Phase 2: Execution (3 seconds)

The selected moves are executed in real-time. This phase handles:

- **Move Execution**: Each move progresses through startup, active, and recovery frames.
- **Hit Detection**: When an attack's active frames overlap with the opponent's position, a hit occurs.
- **Damage Application**: Damage is calculated and applied to the opponent's health.
- **Hitstun Application**: The opponent enters hitstun, preventing them from acting.
- **Knockback**: The opponent is pushed back based on the attack's knockback value.
- **Meter Gain**: Both players gain Super Meter based on actions.

**Key Logic**:
- Move frames are incremented each game loop iteration.
- Hitstun duration decreases each frame.
- Knockback velocity is applied and decays with friction.
- Positions are clamped to prevent characters from leaving the arena.

### Phase 3: Resolution (1 second)

After all moves have been executed, the game briefly pauses to allow players to see the results before transitioning back to Planning.

**Key Logic**:
- Game state is preserved for the next round.
- Characters' selected moves are cleared.
- A new Planning Phase begins.

## Core Mechanics Implementation

### Hit Detection

Hit detection is performed during the Execution Phase when an attack is in its active frames:

```typescript
// Simplified hit detection logic
if (player.moveFrame > move.startup && player.moveFrame <= move.startup + move.active) {
  const distance = Math.abs(player.position.x - opponent.position.x);
  if (distance < 80 && !opponent.inHitstun) {
    // Hit!
    opponent.inHitstun = true;
    opponent.hitstunRemaining = move.hitstun;
    opponent.health -= move.damage;
    opponent.knockbackVelocity.x = move.knockback * (player.facingRight ? 1 : -1);
  }
}
```

### Hitstun & Knockback

When a character is hit, they enter hitstun and are pushed back:

```typescript
if (player.inHitstun) {
  player.hitstunRemaining--;
  player.position.x += player.knockbackVelocity.x;
  player.knockbackVelocity.x *= 0.9; // Friction

  if (player.hitstunRemaining <= 0) {
    player.inHitstun = false;
    player.knockbackVelocity = { x: 0, y: 0 };
  }
}
```

### Directional Influence (DI)

The DI system allows players to influence their knockback trajectory. Currently, the DI input is captured but not fully integrated into knockback calculations. To fully implement DI:

1. Capture the DI input during Planning Phase.
2. During Execution, apply the DI to the knockback velocity:
   ```typescript
   opponent.knockbackVelocity.x += opponent.diInput.x * move.knockback * 0.5;
   opponent.knockbackVelocity.y += opponent.diInput.y * move.knockback * 0.5;
   ```

### Movement

Movement moves (forward/backward) are implemented as simple position changes:

```typescript
if (move.type === 'movement') {
  const direction = move.id === 'moveForward' ? (player.facingRight ? 1 : -1) : (player.facingRight ? -1 : 1);
  player.position.x += direction * 3; // 3 pixels per frame
}
```

### Meter Management

The Super Meter and Burst Meter are currently implemented as simple numeric values. To extend functionality:

- **Super Meter**: Increases by 5 when attacking and 10 when hit. Can be used for Super Moves.
- **Burst Meter**: Decreases when Burst is used, regenerates over time or through specific actions.

## Extending the Game

### Adding New Moves

To add a new move, define it in the `MOVES` object:

```typescript
const MOVES: Record<string, Move> = {
  // ... existing moves ...
  newMove: {
    id: 'newMove',
    name: 'New Move Name',
    startup: 10,      // Frames before the move becomes active
    active: 5,        // Frames during which the move can hit
    recovery: 8,      // Frames after the move ends
    damage: 15,       // Damage dealt on hit
    hitstun: 14,      // Frames of hitstun applied to opponent
    knockback: 5,     // Knockback distance
    type: 'attack',   // 'attack', 'movement', or 'defensive'
  },
};
```

### Implementing Free Cancels

Free Cancels allow players to interrupt a move and switch to another. To implement:

1. Add a `freeCancel` flag to the move selection logic.
2. During Execution, check if a Free Cancel was used and allow move switching.
3. Decrement the `freeCancels` counter when used.

### Implementing Burst

Burst is a defensive mechanic that breaks combos. To implement:

1. Check if the opponent's Burst is available and they are in hitstun.
2. If Burst is used, reset the opponent's hitstun and knockback.
3. Decrement the Burst Meter.

### Adding Characters

To add new characters with unique movesets:

1. Create a new character object with specific move properties.
2. Modify the `Game.tsx` component to load character-specific moves.
3. Adjust rendering logic to differentiate characters visually (e.g., different colors, sizes).

### Implementing AI Opponent

For single-player mode, implement a basic AI:

1. Create an AI decision function that selects moves based on game state.
2. During Planning Phase, call the AI function for the opponent.
3. Adjust difficulty by changing the AI's decision-making logic.

## Debugging & Troubleshooting

### Common Issues

**Issue**: Characters not moving or attacking.  
**Solution**: Check the move selection in the UI. Ensure moves are being selected during the Planning Phase and that the Execution Phase is transitioning correctly.

**Issue**: Health not decreasing after hits.  
**Solution**: Verify hit detection logic. Check if the distance calculation is correct and if hitstun is being applied. Use console logging to debug.

**Issue**: Game loop running too fast or too slow.  
**Solution**: The game loop uses `setInterval` with `1000 / GAME_FPS` (approximately 16.67ms for 60 FPS). Ensure no blocking operations are occurring in the loop.

### Debugging Tools

1. **Browser Console**: Use `console.log()` to output game state and debug information.
2. **React DevTools**: Inspect component state and props.
3. **Canvas Debugging**: Add visual overlays to show hitboxes, hurtboxes, and collision detection.

### Performance Optimization

- **Reduce Rendering Overhead**: Limit Canvas redraws to necessary elements.
- **Optimize Hit Detection**: Use spatial partitioning or bounding box checks before precise collision detection.
- **Debounce State Updates**: Batch state updates to reduce React re-renders.

## Future Enhancements

1. **Multiplayer Support**: Implement WebSocket-based multiplayer using a backend server.
2. **Advanced Combo System**: Implement combo scaling, proration, and advanced cancel mechanics.
3. **Character Roster**: Add multiple characters with unique movesets and animations.
4. **Replay System**: Record and playback matches.
5. **Visual Effects**: Add particle effects, screen shake, and sound effects.
6. **Tutorial Mode**: Implement an interactive tutorial for new players.
7. **Ranking System**: Track player statistics and rankings.

## References

- [YOMI Hustle Basics for Beginners](https://steamcommunity.com/sharedfiles/filedetails/?id=2928043089)
- [YomiHustle/Combo Mechanics - Mizuumi Wiki](https://wiki.gbl.gg/w/YomiHustle/Combo_Mechanics)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Canvas API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

