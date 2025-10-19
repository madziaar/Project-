# YOMIH-like Turn-Based Fighting Game

A web-based turn-based fighting game prototype inspired by "Your Only Move Is HUSTLE" (YOMIH). This game features simultaneous turn planning, where players select their actions without knowing their opponent's choice, followed by a real-time execution phase that determines the outcome.

## 🎮 Game Overview

### Core Concept

Unlike traditional real-time fighting games that demand split-second reflexes, this game emphasizes **strategic decision-making** and **predicting opponent behavior**. Both players simultaneously input their moves and Directional Influence (DI) during a 10-second Planning Phase, then watch as their choices play out in real-time during the 3-second Execution Phase.

### Key Features

- **Simultaneous Turn Planning**: Both players choose moves without seeing the opponent's selection.
- **Real-Time Execution**: Moves are executed frame-by-frame with hit detection and damage calculation.
- **Stick Figure Graphics**: Simple, clear character representation using HTML5 Canvas.
- **Core Mechanics**: Hit detection, hitstun, knockback, health/meter management, and Directional Influence system.
- **Responsive UI**: Intuitive control panels for move selection and DI input.
- **Game Phases**: Planning → Execution → Resolution cycle for each round.

## 🚀 Quick Start

### Prerequisites

- Node.js 22.13.0 or higher
- pnpm package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/yomih-fighting-game.git
cd yomih-fighting-game

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open your browser and navigate to `http://localhost:3000`.

## 📖 Documentation

Comprehensive documentation is provided in the following files:

### For Players

- **[Player Guide](player_guide.md)**: Learn how to play the game, understand mechanics, and develop strategies.

### For Developers

- **[Game Design Document](game_design_document.md)**: Complete game design specification, including mechanics, UI/UX, and technical architecture.
- **[Developer Guide](developer_guide.md)**: Technical guide for understanding the codebase, extending features, and debugging.
- **[Mechanics Reference](mechanics_reference.md)**: Detailed reference for all game mechanics, move properties, and balance considerations.
- **[Testing Checklist](testing_checklist.md)**: Comprehensive testing checklist for QA and bug reporting.
- **[Deployment Guide](deployment_guide.md)**: Instructions for deploying the game to web hosting platforms.

## 🎯 Game Mechanics

### Planning Phase (10 seconds)

Players select their move and set their Directional Influence (DI) input. Available moves include:

- **Light Punch**: Fast, low damage (5)
- **Medium Punch**: Balanced (10 damage)
- **Heavy Punch**: Slow, high damage (20)
- **Move Forward/Backward**: Positioning
- **Block**: Defensive option
- **Burst**: Break out of combos

### Execution Phase (3 seconds)

Selected moves are executed in real-time. The game handles:

- **Hit Detection**: Attacks hit if within range and opponent is not in hitstun.
- **Damage Application**: Health is reduced based on attack damage.
- **Hitstun**: Opponent cannot act for a set duration.
- **Knockback**: Opponent is pushed back from the attacker.
- **Meter Gain**: Super Meter increases through hits and being hit.

### Resolution Phase (1 second)

Brief pause before the next round begins. Game state is preserved and reset for the next Planning Phase.

## 🛠️ Project Structure

```
yomih-fighting-game/
├── client/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx     # Landing page
│   │   │   └── Game.tsx     # Main game component
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # React contexts
│   │   ├── lib/             # Utility functions
│   │   ├── App.tsx          # Main app with routing
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles
│   └── package.json
├── server/                  # Placeholder for backend
├── shared/                  # Placeholder for shared types
├── game_design_document.md  # Game design specification
├── developer_guide.md       # Developer documentation
├── mechanics_reference.md   # Mechanics reference
├── player_guide.md          # Player guide
├── testing_checklist.md     # QA checklist
├── deployment_guide.md      # Deployment instructions
└── README.md                # This file
```

## 🎨 Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Rendering**: HTML5 Canvas API
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Routing**: Wouter

## 📊 Game State Management

The game maintains a centralized state object containing:

- **Phase**: Current game phase (planning, execution, resolution)
- **Timer**: Countdown for current phase
- **Players**: Array of two Character objects with stats and state
- **Frame Count**: Current frame in execution phase

Each character tracks:

- Position, health, meters (super, burst)
- Free cancels, hitstun state, knockback velocity
- Selected move and DI input
- Move execution frame

## 🎮 Controls

### Move Selection

Click on move buttons during the Planning Phase to select your action.

### Directional Influence (DI)

Use the DI sliders to set your directional input:
- **X-axis**: -1 (left) to 1 (right)
- **Y-axis**: -1 (down) to 1 (up)

### Reset Game

Click "Reset Game" to start a new match.

## 🧪 Testing

Run the testing checklist in [testing_checklist.md](testing_checklist.md) to ensure all mechanics are working correctly.

### Common Test Cases

- [ ] Planning Phase transitions correctly after 10 seconds
- [ ] Execution Phase plays out moves correctly
- [ ] Hit detection works at various distances
- [ ] Damage is applied correctly
- [ ] Hitstun prevents actions
- [ ] Knockback pushes characters correctly
- [ ] Meters update appropriately

## 🚀 Deployment

The game can be deployed to various platforms:

- **Vercel**: Recommended for React projects (see [deployment_guide.md](deployment_guide.md))
- **Netlify**: Excellent alternative
- **GitHub Pages**: Free option for static sites
- **Self-hosted**: Traditional web servers (Apache, Nginx)

For detailed deployment instructions, see [deployment_guide.md](deployment_guide.md).

## 📈 Future Enhancements

### Planned Features

- [ ] Full Burst mechanic implementation
- [ ] Free Cancels system
- [ ] Advanced combo mechanics (launchers, restands, wall bounces)
- [ ] Damage scaling and proration
- [ ] Sound effects and music
- [ ] Character animations
- [ ] Multiple characters with unique movesets
- [ ] Multiplayer support (WebSocket-based)
- [ ] AI opponent
- [ ] Replay system
- [ ] Ranking system

### Development Roadmap

**Phase 1 (Current)**: Core mechanics prototype  
**Phase 2**: Advanced combo system and balance  
**Phase 3**: Multiplayer and online features  
**Phase 4**: Character roster expansion  
**Phase 5**: Community features and modding support

## 🐛 Known Issues & Limitations

### Current Limitations

- Blocking mechanics not fully implemented
- Burst mechanics partially implemented
- Free Cancels not implemented
- Advanced combo mechanics not implemented
- Damage scaling not implemented
- DI captured but not fully integrated into knockback
- Single-player mode only
- No sound or music
- Limited animations

See [testing_checklist.md](testing_checklist.md) for a complete list of known issues.

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure all tests pass and follow the existing code style.

## 📝 License

This project is provided as-is for educational and development purposes. It is inspired by "Your Only Move Is HUSTLE" but is an independent implementation.

## 🙏 Acknowledgments

- Inspired by "Your Only Move Is HUSTLE" by Juno Okano
- Community guides and wikis on Steam and Mizuumi
- React, TypeScript, and Vite communities

## 📞 Support

For issues, questions, or suggestions:

1. Check the [Player Guide](player_guide.md) for gameplay questions
2. Check the [Developer Guide](developer_guide.md) for technical issues
3. Review the [testing_checklist.md](testing_checklist.md) for known issues
4. Open an issue on GitHub

## 📚 References

[1] Steam Community :: Guide :: YOMI Hustle Basics for Beginners. (2023, February 3). *Steamcommunity.com*. Retrieved from https://steamcommunity.com/sharedfiles/filedetails/?id=2928043089

[2] YomiHustle/Combo Mechanics - Mizuumi Wiki. (n.d.). *Wiki.gbl.gg*. Retrieved from https://wiki.gbl.gg/w/YomiHustle/Combo_Mechanics

[3] Your Only Move Is HUSTLE. (n.d.). *Steam*. Retrieved from https://store.steampowered.com/app/2212330/Your_Only_Move_Is_HUSTLE/

---

**Version**: 1.0  
**Last Updated**: October 19, 2025  
**Author**: Manus AI

Enjoy the game and happy fighting!

