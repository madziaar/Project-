import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// Game Constants
const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 600;
const GAME_FPS = 60;
const PLANNING_TIME = 10000; // 10 seconds for planning phase
const EXECUTION_TIME = 3000; // 3 seconds for execution phase

// Game Types
interface Position {
  x: number;
  y: number;
}

interface Move {
  id: string;
  name: string;
  startup: number;
  active: number;
  recovery: number;
  damage: number;
  hitstun: number;
  knockback: number;
  type: 'attack' | 'movement' | 'defensive';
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
  diInput: Position; // Directional Influence input
  selectedMove: Move | null;
  moveFrame: number; // Current frame of the selected move
  facingRight: boolean;
}

interface GameState {
  phase: 'planning' | 'execution' | 'resolution';
  phaseTimer: number;
  players: [Character, Character];
  frameCount: number;
}

// Character Moves
const MOVES: Record<string, Move> = {
  lightPunch: {
    id: 'lightPunch',
    name: 'Light Punch',
    startup: 4,
    active: 3,
    recovery: 6,
    damage: 5,
    hitstun: 8,
    knockback: 2,
    type: 'attack',
  },
  mediumPunch: {
    id: 'mediumPunch',
    name: 'Medium Punch',
    startup: 7,
    active: 4,
    recovery: 8,
    damage: 10,
    hitstun: 12,
    knockback: 4,
    type: 'attack',
  },
  heavyPunch: {
    id: 'heavyPunch',
    name: 'Heavy Punch',
    startup: 12,
    active: 5,
    recovery: 12,
    damage: 20,
    hitstun: 16,
    knockback: 8,
    type: 'attack',
  },
  moveForward: {
    id: 'moveForward',
    name: 'Move Forward',
    startup: 0,
    active: 30,
    recovery: 0,
    damage: 0,
    hitstun: 0,
    knockback: 0,
    type: 'movement',
  },
  moveBackward: {
    id: 'moveBackward',
    name: 'Move Backward',
    startup: 0,
    active: 30,
    recovery: 0,
    damage: 0,
    hitstun: 0,
    knockback: 0,
    type: 'movement',
  },
  block: {
    id: 'block',
    name: 'Block',
    startup: 0,
    active: 30,
    recovery: 0,
    damage: 0,
    hitstun: 0,
    knockback: 0,
    type: 'defensive',
  },
  burst: {
    id: 'burst',
    name: 'Burst',
    startup: 1,
    active: 1,
    recovery: 5,
    damage: 0,
    hitstun: 0,
    knockback: 0,
    type: 'defensive',
  },
};

// Stick Figure Renderer
const drawStickFigure = (
  ctx: CanvasRenderingContext2D,
  position: Position,
  facingRight: boolean,
  isHit: boolean
) => {
  const scale = facingRight ? 1 : -1;
  ctx.save();
  ctx.translate(position.x, position.y);
  ctx.scale(scale, 1);

  const color = isHit ? '#ff6b6b' : '#000000';
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;

  // Head
  ctx.beginPath();
  ctx.arc(0, -40, 12, 0, Math.PI * 2);
  ctx.stroke();

  // Body
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(0, 0);
  ctx.stroke();

  // Arms
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(-20, -10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(20, -10);
  ctx.stroke();

  // Legs
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-12, 20);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(12, 20);
  ctx.stroke();

  ctx.restore();
};

// Game Component
export function getHealthBarColor(health: number): string {
  return health > 50 ? '#4caf50' : health > 25 ? '#ff9800' : '#ff6b6b';
}

export default function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameStateRef = useRef<GameState>({
    phase: 'planning',
    phaseTimer: PLANNING_TIME,
    players: [
      {
        id: 'p1',
        name: 'Player 1',
        position: { x: 300, y: 400 },
        health: 100,
        maxHealth: 100,
        superMeter: 0,
        burstMeter: 100,
        freeCancels: 2,
        maxFreeCancels: 2,
        inHitstun: false,
        hitstunRemaining: 0,
        knockbackVelocity: { x: 0, y: 0 },
        diInput: { x: 0, y: 0 },
        selectedMove: null,
        moveFrame: 0,
        facingRight: true,
      },
      {
        id: 'p2',
        name: 'Player 2',
        position: { x: 900, y: 400 },
        health: 100,
        maxHealth: 100,
        superMeter: 0,
        burstMeter: 100,
        freeCancels: 2,
        maxFreeCancels: 2,
        inHitstun: false,
        hitstunRemaining: 0,
        knockbackVelocity: { x: 0, y: 0 },
        diInput: { x: 0, y: 0 },
        selectedMove: null,
        moveFrame: 0,
        facingRight: false,
      },
    ],
    frameCount: 0,
  });

  const [gameState, setGameState] = useState<GameState>(gameStateRef.current);
  const [selectedMoveP1, setSelectedMoveP1] = useState<Move | null>(null);
  const [selectedMoveP2, setSelectedMoveP2] = useState<Move | null>(null);
  const [diP1, setDiP1] = useState<Position>({ x: 0, y: 0 });
  const [diP2, setDiP2] = useState<Position>({ x: 0, y: 0 });
  const [gameLog, setGameLog] = useState<string[]>(['Game started. Planning phase begins.']);

  // Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gameLoop = setInterval(() => {
      const state = gameStateRef.current;

      // Update phase timer
      state.phaseTimer -= 1000 / GAME_FPS;

      // Phase transitions
      if (state.phase === 'planning' && state.phaseTimer <= 0) {
        state.phase = 'execution';
        state.phaseTimer = EXECUTION_TIME;
        state.players[0].selectedMove = selectedMoveP1;
        state.players[0].diInput = diP1;
        state.players[1].selectedMove = selectedMoveP2;
        state.players[1].diInput = diP2;
        setGameLog((prev) => [...prev, 'Execution phase begins!']);
      } else if (state.phase === 'execution' && state.phaseTimer <= 0) {
        state.phase = 'resolution';
        state.phaseTimer = 1000;
        setGameLog((prev) => [...prev, 'Resolution phase. Preparing next round...']);
      } else if (state.phase === 'resolution' && state.phaseTimer <= 0) {
        state.phase = 'planning';
        state.phaseTimer = PLANNING_TIME;
        state.frameCount = 0;
        state.players[0].selectedMove = null;
        state.players[0].moveFrame = 0;
        state.players[1].selectedMove = null;
        state.players[1].moveFrame = 0;
        setSelectedMoveP1(null);
        setSelectedMoveP2(null);
        setGameLog((prev) => [...prev, 'New round. Planning phase begins.']);
      }

      // Execution phase logic
      if (state.phase === 'execution') {
        state.frameCount++;

        // Update character positions and move execution
        for (let i = 0; i < 2; i++) {
          const player = state.players[i];
          const opponent = state.players[1 - i];

          if (player.selectedMove) {
            player.moveFrame++;
            const move = player.selectedMove;
            const totalFrames = move.startup + move.active + move.recovery;

            // Movement execution
            if (move.type === 'movement') {
              const direction = move.id === 'moveForward' ? (player.facingRight ? 1 : -1) : (player.facingRight ? -1 : 1);
              player.position.x += direction * 3;
            }

            // Hit detection (during active frames)
            if (player.moveFrame > move.startup && player.moveFrame <= move.startup + move.active) {
              const distance = Math.abs(player.position.x - opponent.position.x);
              if (distance < 80 && !opponent.inHitstun) {
                // Hit!
                opponent.inHitstun = true;
                opponent.hitstunRemaining = move.hitstun;
                opponent.health -= move.damage;
                opponent.superMeter += 10;
                opponent.knockbackVelocity.x = move.knockback * (player.facingRight ? 1 : -1);
                player.superMeter += 5;
                setGameLog((prev) => [
                  ...prev,
                  `${player.name} hit ${opponent.name} with ${move.name}! Damage: ${move.damage}`,
                ]);
              }
            }

            // Reset move after completion
            if (player.moveFrame >= totalFrames) {
              player.selectedMove = null;
              player.moveFrame = 0;
            }
          }

          // Apply hitstun
          if (player.inHitstun) {
            player.hitstunRemaining--;
            player.position.x += player.knockbackVelocity.x;
            player.knockbackVelocity.x *= 0.9; // Friction

            if (player.hitstunRemaining <= 0) {
              player.inHitstun = false;
              player.knockbackVelocity = { x: 0, y: 0 };
            }
          }

          // Clamp positions to canvas
          player.position.x = Math.max(50, Math.min(CANVAS_WIDTH - 50, player.position.x));
        }
      }

      setGameState({ ...state });

      // Render
      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Draw ground
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 450);
      ctx.lineTo(CANVAS_WIDTH, 450);
      ctx.stroke();

      // Draw characters
      state.players.forEach((player, index) => {
        drawStickFigure(ctx, player.position, player.facingRight, player.inHitstun);

        // Draw health bar
        const barX = index === 0 ? 20 : CANVAS_WIDTH - 220;
        const barWidth = 200;
        const barHeight = 20;
        ctx.fillStyle = '#ddd';
        ctx.fillRect(barX, 20, barWidth, barHeight);
        ctx.fillStyle = getHealthBarColor(player.health);
        ctx.fillRect(barX, 20, (player.health / player.maxHealth) * barWidth, barHeight);
        ctx.strokeStyle = '#333';
        ctx.strokeRect(barX, 20, barWidth, barHeight);
        ctx.fillStyle = '#000';
        ctx.font = '12px Arial';
        ctx.fillText(`${player.name}: ${player.health}/${player.maxHealth}`, barX + 5, 35);

        // Draw super meter
        ctx.fillStyle = '#ddd';
        ctx.fillRect(barX, 50, barWidth, 10);
        ctx.fillStyle = '#2196f3';
        ctx.fillRect(barX, 50, (player.superMeter / 100) * barWidth, 10);
        ctx.strokeStyle = '#333';
        ctx.strokeRect(barX, 50, barWidth, 10);

        // Draw burst meter
        ctx.fillStyle = '#ddd';
        ctx.fillRect(barX, 65, barWidth, 10);
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(barX, 65, (player.burstMeter / 100) * barWidth, 10);
        ctx.strokeStyle = '#333';
        ctx.strokeRect(barX, 65, barWidth, 10);
      });

      // Draw phase info
      ctx.fillStyle = '#000';
      ctx.font = 'bold 16px Arial';
      ctx.fillText(`Phase: ${state.phase.toUpperCase()}`, CANVAS_WIDTH / 2 - 80, 30);
      ctx.font = '14px Arial';
      ctx.fillText(`Time: ${(state.phaseTimer / 1000).toFixed(1)}s`, CANVAS_WIDTH / 2 - 50, 55);
    }, 1000 / GAME_FPS);

    return () => clearInterval(gameLoop);
  }, [selectedMoveP1, selectedMoveP2, diP1, diP2]);

  const handleSelectMove = (player: number, move: Move) => {
    if (gameStateRef.current.phase === 'planning') {
      if (player === 0) {
        setSelectedMoveP1(move);
      } else {
        setSelectedMoveP2(move);
      }
    }
  };

  const handleDIChange = (player: number, x: number, y: number) => {
    if (player === 0) {
      setDiP1({ x, y });
    } else {
      setDiP2({ x, y });
    }
  };

  const handleResetGame = () => {
    gameStateRef.current = {
      phase: 'planning',
      phaseTimer: PLANNING_TIME,
      players: [
        {
          id: 'p1',
          name: 'Player 1',
          position: { x: 300, y: 400 },
          health: 100,
          maxHealth: 100,
          superMeter: 0,
          burstMeter: 100,
          freeCancels: 2,
          maxFreeCancels: 2,
          inHitstun: false,
          hitstunRemaining: 0,
          knockbackVelocity: { x: 0, y: 0 },
          diInput: { x: 0, y: 0 },
          selectedMove: null,
          moveFrame: 0,
          facingRight: true,
        },
        {
          id: 'p2',
          name: 'Player 2',
          position: { x: 900, y: 400 },
          health: 100,
          maxHealth: 100,
          superMeter: 0,
          burstMeter: 100,
          freeCancels: 2,
          maxFreeCancels: 2,
          inHitstun: false,
          hitstunRemaining: 0,
          knockbackVelocity: { x: 0, y: 0 },
          diInput: { x: 0, y: 0 },
          selectedMove: null,
          moveFrame: 0,
          facingRight: false,
        },
      ],
      frameCount: 0,
    };
    setGameState(gameStateRef.current);
    setSelectedMoveP1(null);
    setSelectedMoveP2(null);
    setGameLog(['Game reset. Planning phase begins.']);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">YOMIH-like Fighting Game Prototype</h1>

        {/* Game Canvas */}
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="border-4 border-white mb-6 w-full bg-white"
        />

        {/* Controls */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Player 1 Controls */}
          <Card className="p-4 bg-gray-800 border-blue-500">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Player 1 - Planning</h2>
            <div className="space-y-2 mb-4">
              <p className="text-sm">Selected Move: {selectedMoveP1?.name || 'None'}</p>
              <p className="text-sm">DI: ({diP1.x.toFixed(1)}, {diP1.y.toFixed(1)})</p>
            </div>
            <div className="space-y-2 mb-4">
              {Object.values(MOVES).map((move) => (
                <Button
                  key={move.id}
                  onClick={() => handleSelectMove(0, move)}
                  variant={selectedMoveP1?.id === move.id ? 'default' : 'outline'}
                  className="w-full"
                >
                  {move.name}
                </Button>
              ))}
            </div>
            <div className="space-y-2">
              <label className="block text-sm">DI Direction (X: -1 to 1, Y: -1 to 1)</label>
              <div className="flex gap-2">
                <input
                  type="range"
                  min="-1"
                  max="1"
                  step="0.1"
                  value={diP1.x}
                  onChange={(e) => handleDIChange(0, parseFloat(e.target.value), diP1.y)}
                  className="flex-1"
                />
                <input
                  type="range"
                  min="-1"
                  max="1"
                  step="0.1"
                  value={diP1.y}
                  onChange={(e) => handleDIChange(0, diP1.x, parseFloat(e.target.value))}
                  className="flex-1"
                />
              </div>
            </div>
          </Card>

          {/* Player 2 Controls */}
          <Card className="p-4 bg-gray-800 border-red-500">
            <h2 className="text-2xl font-bold mb-4 text-red-400">Player 2 - Planning</h2>
            <div className="space-y-2 mb-4">
              <p className="text-sm">Selected Move: {selectedMoveP2?.name || 'None'}</p>
              <p className="text-sm">DI: ({diP2.x.toFixed(1)}, {diP2.y.toFixed(1)})</p>
            </div>
            <div className="space-y-2 mb-4">
              {Object.values(MOVES).map((move) => (
                <Button
                  key={move.id}
                  onClick={() => handleSelectMove(1, move)}
                  variant={selectedMoveP2?.id === move.id ? 'default' : 'outline'}
                  className="w-full"
                >
                  {move.name}
                </Button>
              ))}
            </div>
            <div className="space-y-2">
              <label className="block text-sm">DI Direction (X: -1 to 1, Y: -1 to 1)</label>
              <div className="flex gap-2">
                <input
                  type="range"
                  min="-1"
                  max="1"
                  step="0.1"
                  value={diP2.x}
                  onChange={(e) => handleDIChange(1, parseFloat(e.target.value), diP2.y)}
                  className="flex-1"
                />
                <input
                  type="range"
                  min="-1"
                  max="1"
                  step="0.1"
                  value={diP2.y}
                  onChange={(e) => handleDIChange(1, diP2.x, parseFloat(e.target.value))}
                  className="flex-1"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Game Log */}
        <Card className="p-4 bg-gray-800 mb-6">
          <h2 className="text-xl font-bold mb-2">Game Log</h2>
          <div className="bg-gray-900 p-3 rounded h-32 overflow-y-auto text-sm">
            {gameLog.map((log, index) => (
              <p key={index} className="text-gray-300">
                {log}
              </p>
            ))}
          </div>
        </Card>

        {/* Reset Button */}
        <Button onClick={handleResetGame} className="w-full">
          Reset Game
        </Button>
      </div>
    </div>
  );
}

