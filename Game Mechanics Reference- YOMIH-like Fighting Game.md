# Game Mechanics Reference: YOMIH-like Fighting Game

**Author**: Manus AI  
**Date**: October 19, 2025  
**Version**: 1.0

## Overview

This document serves as a comprehensive reference for all game mechanics in the YOMIH-like turn-based fighting game prototype. It is intended for both players learning the game and developers implementing advanced features.

## Game Phases

### Planning Phase (10 seconds)

During the Planning Phase, both players simultaneously select their actions without seeing the opponent's choice. This is the strategic decision-making phase where players must anticipate and predict their opponent's moves.

**Available Actions**:
- **Attacks**: Light Punch, Medium Punch, Heavy Punch
- **Movement**: Move Forward, Move Backward
- **Defense**: Block, Burst
- **Directional Influence (DI)**: Adjust knockback trajectory using the DI wheel

**Key Mechanics**:
- Players can change their selection at any time during this phase.
- The timer counts down from 10 seconds.
- When time expires, the phase automatically transitions to Execution.
- Both players' selections are locked in simultaneously.

### Execution Phase (3 seconds)

The Execution Phase plays out the results of both players' Planning Phase decisions in real-time. Moves are executed frame-by-frame, with hit detection, damage application, and state changes occurring dynamically.

**Key Events**:
- **Move Startup**: The initial frames of a move where the character is preparing the attack.
- **Active Frames**: The frames during which the move can hit an opponent.
- **Recovery**: The frames after the move ends, during which the character is vulnerable.
- **Hit Detection**: When an active attack overlaps with the opponent's position.
- **Hitstun**: The opponent is unable to act after being hit.
- **Knockback**: The opponent is pushed back based on the attack's properties.
- **Meter Gain**: Both players gain Super Meter through various actions.

**Phase Characteristics**:
- All actions play out simultaneously based on frame data.
- Hit detection is continuous during active frames.
- Knockback and hitstun are applied immediately upon hit.
- The phase ends after 3 seconds or when all moves have completed.

### Resolution Phase (1 second)

The Resolution Phase is a brief pause between rounds, allowing players to see the results of the Execution Phase before the next Planning Phase begins.

**Key Actions**:
- Game state is updated and preserved.
- Characters' selected moves are cleared.
- Health, meters, and other stats are finalized.
- The game prepares for the next round.

## Character Stats

Each character has the following base stats:

| Stat | Value | Description |
|------|-------|-------------|
| Health | 100 | Maximum health points. Reaching 0 results in defeat. |
| Super Meter | 0-100 | Meter that fills through actions. Used for Super Moves and advanced techniques. |
| Burst Meter | 100 | Defensive meter used for the Burst mechanic. Decreases when Burst is used. |
| Free Cancels | 2 | Limited-use resource for canceling moves. Regenerates through hits. |

## Attack Properties

All attacks have the following frame data properties:

| Property | Description |
|----------|-------------|
| **Startup** | Frames before the attack becomes active. During this time, the character cannot be interrupted. |
| **Active** | Frames during which the attack can hit an opponent. Longer active frames mean more forgiving timing. |
| **Recovery** | Frames after the attack ends. During recovery, the character is vulnerable to counterattacks. |
| **Damage** | Damage dealt to the opponent on hit. Subject to scaling in longer combos. |
| **Hitstun** | Frames the opponent is unable to act after being hit. Longer hitstun creates combo opportunities. |
| **Knockback** | Distance the opponent is pushed back on hit. Measured in pixels per frame. |

### Move List

#### Light Punch
- **Startup**: 4 frames
- **Active**: 3 frames
- **Recovery**: 6 frames
- **Damage**: 5
- **Hitstun**: 8 frames
- **Knockback**: 2 pixels/frame
- **Notes**: Fast startup, short range, low damage. Ideal for quick combos and pressure.

#### Medium Punch
- **Startup**: 7 frames
- **Active**: 4 frames
- **Recovery**: 8 frames
- **Damage**: 10
- **Hitstun**: 12 frames
- **Knockback**: 4 pixels/frame
- **Notes**: Balanced startup and damage. Good for mid-range pressure.

#### Heavy Punch
- **Startup**: 12 frames
- **Active**: 5 frames
- **Recovery**: 12 frames
- **Damage**: 20
- **Hitstun**: 16 frames
- **Knockback**: 8 pixels/frame
- **Notes**: Slow startup, high damage and knockback. Risky but rewarding.

#### Move Forward
- **Startup**: 0 frames
- **Active**: 30 frames
- **Recovery**: 0 frames
- **Damage**: 0
- **Hitstun**: 0 frames
- **Knockback**: 0 pixels/frame
- **Notes**: Movement action. Moves the character forward at 3 pixels/frame.

#### Move Backward
- **Startup**: 0 frames
- **Active**: 30 frames
- **Recovery**: 0 frames
- **Damage**: 0
- **Hitstun**: 0 frames
- **Knockback**: 0 pixels/frame
- **Notes**: Movement action. Moves the character backward at 3 pixels/frame.

#### Block
- **Startup**: 0 frames
- **Active**: 30 frames
- **Recovery**: 0 frames
- **Damage**: 0
- **Hitstun**: 0 frames
- **Knockback**: 0 frames
- **Notes**: Defensive action. Currently a placeholder; blocking mechanics not fully implemented.

#### Burst
- **Startup**: 1 frame
- **Active**: 1 frame
- **Recovery**: 5 frames
- **Damage**: 0
- **Hitstun**: 0 frames
- **Knockback**: 0 pixels/frame
- **Notes**: Defensive action. Breaks opponent's combo when used during hitstun. Consumes entire Burst Meter.

## Core Mechanics

### Hit Detection

Hit detection occurs when an attack's active frames overlap with the opponent's position and the opponent is not already in hitstun.

**Detection Formula**:
```
distance = |player.position.x - opponent.position.x|
hit = (distance < 80) && (opponent.inHitstun == false) && (attack is in active frames)
```

**Range**: Attacks have a range of approximately 80 pixels.

### Hitstun

Hitstun is the state where a character is unable to act after being hit. The duration is determined by the attack's hitstun value.

**Hitstun Mechanics**:
- Hitstun duration decreases by 1 frame per game loop iteration.
- During hitstun, the character cannot select new moves or perform actions.
- Knockback is applied simultaneously with hitstun.
- When hitstun reaches 0, the character returns to a normal state.

**Hitstun Scaling**:
- In longer combos, hitstun duration may decrease (not currently implemented).
- Counter hits add extra hitstun (not currently implemented).

### Knockback

Knockback is the distance and velocity at which a character is pushed back after being hit. It is applied during hitstun and decays over time due to friction.

**Knockback Formula**:
```
knockback_velocity = attack.knockback * (facing_direction)
position += knockback_velocity
knockback_velocity *= 0.9 (friction decay per frame)
```

**Directional Influence (DI) Interaction**:
- DI input can modify knockback trajectory (not fully implemented).
- DI away from a corner can help escape corner pressure.

### Directional Influence (DI)

Directional Influence allows players to subtly alter their character's trajectory when hit, making it harder for opponents to continue combos.

**DI Input**:
- Players input a direction on a 2D wheel during the Planning Phase.
- X-axis ranges from -1 (left) to 1 (right).
- Y-axis ranges from -1 (down) to 1 (up).

**DI Effects** (not fully implemented):
- Shifts the character's position slightly in the DI direction.
- Adds velocity to the knockback in the DI direction.
- Effectiveness increases with combo scaling.

**Grounded DI**:
- Only the horizontal (X) component is effective when grounded.
- DI away from a corner forces knockback out of the corner.

### Super Meter

The Super Meter is a resource that fills through various actions and can be used for powerful Super Moves and advanced techniques.

**Meter Gain**:
- **Attacking**: +5 Super Meter per hit.
- **Being Hit**: +10 Super Meter per hit.
- **Whiff Cancels**: +X Super Meter (not implemented).
- **Parries**: +X Super Meter (not implemented).
- **Taunts**: +X Super Meter (not implemented).

**Meter Usage**:
- **Super Moves**: Consume 1 bar of Super Meter (not implemented).
- **Instant Cancel**: Consumes 1 bar to become fully actionable (not implemented).
- **Burst Cancel**: Consumes Burst Meter, not Super Meter (not implemented).

### Burst Meter

The Burst Meter is a defensive resource used for the Burst mechanic, which breaks opponent combos.

**Burst Meter Properties**:
- Maximum value: 100
- Starts at 100 (fully charged)
- Decreases when Burst is used
- Regenerates over time or through specific actions (not fully implemented)

**Burst Mechanic**:
- **Activation**: Can only be used during hitstun.
- **Effect**: Immediately breaks the opponent's combo and resets both characters to neutral.
- **Cost**: Consumes the entire Burst Meter.
- **Counterplay**: Bursts can be predicted and "parried" by the opponent (not implemented).

## Advanced Mechanics (Future Implementation)

### Free Cancels

Free Cancels allow players to interrupt a move and switch to another action before it fully executes.

**Mechanics**:
- Limited resource (2 per round, regenerates on hit).
- Can be used to cancel most moves into other attacks, defensive options, or movement.
- Provides reactive gameplay and adaptation opportunities.

**Implementation Notes**:
- Requires tracking which move is currently executing.
- Needs UI feedback showing remaining Free Cancels.
- Should be integrated into the move selection logic.

### Whiff Cancels

Whiff Cancels allow players to cut short the recovery of a missed attack using the Burst Meter.

**Mechanics**:
- Costs approximately 75% of the Burst Meter.
- Provides a limited set of follow-up options (no movement, block, or certain attacks).
- Useful for escaping unsafe situations after a whiffed attack.

### Combo Mechanics

**Launchers**: Attacks that send the opponent airborne, enabling extended combos.

**Knockdowns**: Moves with the knockdown property that put the opponent on the ground after hitstun ends.

**Restands**: Hitting an opponent as they land from an air combo to transition them back into a grounded combo.

**Wall Interactions**:
- **Wall Bounce**: Hitting a wall in air hitstun causes a bounce with extra hitstun.
- **Wall Splat**: Certain moves cause an opponent to splat against a wall, creating follow-up opportunities.

### Damage Scaling & Proration

**Damage Scaling**: Damage dealt by subsequent hits in a combo decreases progressively.

**Proration**: A mechanic that modifies combo damage based on the initial move used.

**Minimum Damage**: Certain moves guarantee a minimum damage output regardless of scaling.

## Game Balance Considerations

### Attack Balance

- **Light Punch**: Fast and safe, but low damage. Ideal for pressure and combos.
- **Medium Punch**: Balanced risk/reward. Good for mid-range play.
- **Heavy Punch**: High risk, high reward. Punishable if whiffed.

### Meter Management

- Super Meter fills quickly through hits, encouraging aggressive play.
- Burst Meter starts full but is a limited resource, requiring careful usage.
- Free Cancels provide reactive gameplay but are limited.

### Spacing & Positioning

- Characters can move forward and backward to control distance.
- Knockback pushes characters apart, naturally creating spacing.
- DI can help escape corner pressure and unfavorable positions.

## Win Conditions

A player wins when the opponent's health reaches 0. The game automatically declares a winner and can be reset for a new match.

## References

[1] Steam Community :: Guide :: YOMI Hustle Basics for Beginners (VERY OUT OF DATE). (2023, February 3). *Steamcommunity.com*. Retrieved from https://steamcommunity.com/sharedfiles/filedetails/?id=2928043089

[2] YomiHustle/Combo Mechanics - Mizuumi Wiki. (n.d.). *Wiki.gbl.gg*. Retrieved from https://wiki.gbl.gg/w/YomiHustle/Combo_Mechanics

