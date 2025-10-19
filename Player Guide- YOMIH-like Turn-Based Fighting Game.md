# Player Guide: YOMIH-like Turn-Based Fighting Game

**Author**: Manus AI  
**Date**: October 19, 2025  
**Version**: 1.0

## Welcome to the Game!

This guide will teach you the basics of playing the YOMIH-like turn-based fighting game. Unlike traditional real-time fighting games, this game emphasizes strategic decision-making and predicting your opponent's moves.

## Game Objective

Your goal is to reduce your opponent's health to zero before they reduce yours. The game is won when one player's health reaches 0.

## Game Flow

### Round Structure

Each round consists of three phases:

1. **Planning Phase (10 seconds)**: You and your opponent simultaneously select your moves without seeing each other's choices.
2. **Execution Phase (3 seconds)**: The selected moves are played out in real-time, and the results are determined.
3. **Resolution Phase (1 second)**: A brief pause before the next round begins.

This cycle repeats until one player's health reaches zero.

## Planning Phase: Making Your Decision

During the Planning Phase, you have 10 seconds to decide your move and set your Directional Influence (DI).

### Selecting a Move

You have several moves available:

**Offensive Moves**:
- **Light Punch**: Fast startup (4 frames), low damage (5). Good for quick pressure and combos.
- **Medium Punch**: Balanced startup (7 frames) and damage (10). Versatile for mid-range play.
- **Heavy Punch**: Slow startup (12 frames), high damage (20). Risky but rewarding if it lands.

**Movement Moves**:
- **Move Forward**: Advance toward your opponent to close the distance.
- **Move Backward**: Retreat to create space and avoid attacks.

**Defensive Moves**:
- **Block**: Prepare to defend (mechanics not fully implemented).
- **Burst**: Break out of a combo if you're being hit (requires Burst Meter to be available).

### Understanding Frame Data

Each move has frame data that determines its timing and properties:

- **Startup**: How many frames before the move becomes active. During startup, you cannot be interrupted.
- **Active**: How many frames the move can hit. More active frames mean more forgiving timing.
- **Recovery**: How many frames after the move ends. During recovery, you're vulnerable.
- **Damage**: How much health the opponent loses if hit.
- **Hitstun**: How many frames the opponent cannot act if hit.
- **Knockback**: How far the opponent is pushed back.

**Example**: Light Punch has 4 startup frames, meaning it takes 4 frames before it can hit. If your opponent moves away during those 4 frames, your attack will miss.

### Setting Your Directional Influence (DI)

DI allows you to influence your character's trajectory when hit, making it harder for opponents to continue combos.

**How to Use DI**:
1. During the Planning Phase, adjust the DI sliders.
2. X-axis: -1 (left) to 1 (right)
3. Y-axis: -1 (down) to 1 (up)
4. DI is applied to every hit you take during the Execution Phase.

**DI Strategy**:
- DI away from your opponent to increase distance and escape combos.
- DI toward your opponent if you want to maintain pressure.
- Neutral DI (0, 0) is sometimes the safest option.

## Execution Phase: Watching the Action

Once both players have submitted their moves, the Execution Phase begins. Your selected moves and your opponent's moves are executed simultaneously in real-time.

### What Happens During Execution

1. **Move Startup**: Your move begins its startup frames.
2. **Active Frames**: If your move's active frames overlap with your opponent's position, you hit them!
3. **Hit Effects**: On a successful hit:
   - Damage is dealt to the opponent.
   - The opponent enters hitstun (cannot act).
   - The opponent is pushed back by knockback.
   - Both players gain Super Meter.
4. **Recovery**: After your move's active frames, you enter recovery, during which you're vulnerable.

### Hitstun & Knockback

When you're hit, you enter **hitstun**, a state where you cannot act. The duration depends on the attack that hit you. During hitstun, you're also pushed back by **knockback**, which is the distance you're knocked away from your opponent.

**Hitstun Mechanics**:
- You cannot select new moves during hitstun.
- Your DI input from the Planning Phase is applied to your knockback.
- When hitstun ends, you return to a normal state.

## Resource Management

### Super Meter

The Super Meter (blue bar) fills through your actions and can be used for powerful moves.

**How to Gain Super Meter**:
- **Attacking**: +5 Super Meter per successful hit.
- **Being Hit**: +10 Super Meter per hit.

**Using Super Meter**:
- Future updates will include Super Moves and advanced techniques that consume Super Meter.

### Burst Meter

The Burst Meter (red bar) is a defensive resource. It starts full and decreases when you use Burst.

**Burst Mechanic**:
- **When to Use**: Use Burst when you're being hit and want to break out of a combo.
- **Effect**: Immediately stops the opponent's combo and resets both characters to a neutral state.
- **Cost**: Consumes your entire Burst Meter.
- **Risk**: If your opponent predicts your Burst, they can counter it (not fully implemented).

**Burst Strategy**:
- Don't waste Burst on single hits; save it for extended combos.
- Predict when your opponent will try to combo and use Burst preemptively.
- Once you've used Burst, you're vulnerable until it regenerates.

## Basic Strategy

### Spacing

Spacing is the distance between you and your opponent. Different moves have different ranges.

**Spacing Tips**:
- Use Light Punch for close-range pressure.
- Use Heavy Punch from mid-range for high damage.
- Use Movement to control distance and avoid attacks.

### Prediction & Mind Games

Since both players choose moves simultaneously without seeing the opponent's choice, prediction is key.

**Prediction Strategies**:
- **Pattern Recognition**: If your opponent always moves forward, predict it and throw an attack.
- **Risk/Reward**: If your opponent always uses Heavy Punch, move away to make them whiff (miss).
- **Mix-ups**: Vary your moves to keep your opponent guessing.

### Combo Potential

While this prototype has basic combo mechanics, future versions will include more advanced combo systems.

**Current Combo Mechanics**:
- If your first attack hits, you gain Super Meter, which can be used for follow-ups.
- Longer combos deal less damage due to scaling (not fully implemented).

### Defense

Defense is equally important as offense.

**Defensive Options**:
- **Move Away**: Use Move Backward to create distance and avoid attacks.
- **Burst**: Use Burst to break out of combos (if available).
- **DI**: Use DI to escape combos by influencing your knockback trajectory.

## Common Beginner Mistakes

1. **Always Using Heavy Punch**: Heavy Punch is slow and risky. Mix in faster moves for pressure.
2. **Ignoring Spacing**: Moves have limited range. Pay attention to distance.
3. **Wasting Burst**: Don't use Burst on single hits. Save it for extended combos.
4. **Predictable Patterns**: Vary your moves to keep your opponent guessing.
5. **Neglecting DI**: DI can help you escape combos. Always set a DI direction.

## Tips for Improvement

1. **Learn Frame Data**: Understanding startup, active, and recovery frames is crucial for predicting outcomes.
2. **Practice Spacing**: Spend time learning the range of each move.
3. **Develop Reads**: Learn to predict your opponent's moves based on patterns.
4. **Manage Resources**: Use Super Meter and Burst wisely.
5. **Adapt**: If a strategy isn't working, change it up. Don't be predictable.

## Game Controls

### Move Selection

Click on the move buttons in your control panel to select your move during the Planning Phase.

### DI Input

Use the DI sliders to set your Directional Influence:
- **X-axis Slider**: Controls left (-1) to right (1) direction.
- **Y-axis Slider**: Controls down (-1) to up (1) direction.

### Reset Game

Click the "Reset Game" button to start a new match.

## Frequently Asked Questions

**Q: Can I change my move after I've selected it?**  
A: Yes! During the Planning Phase, you can change your move selection at any time before the timer runs out.

**Q: What happens if both players select the same move?**  
A: Both moves execute simultaneously. If both are attacks and they hit each other, both players take damage.

**Q: How do I know if my attack will hit?**  
A: Your attack hits if your opponent is within range (approximately 80 pixels) and not already in hitstun. The distance between characters is shown on the canvas.

**Q: Can I block attacks?**  
A: Block is available as a move option, but blocking mechanics are not fully implemented in this prototype.

**Q: How do I win?**  
A: Reduce your opponent's health to zero through successful attacks and combos.

## Next Steps

Now that you understand the basics, jump into a game and start playing! Remember, the key to success is prediction, spacing, and resource management. Good luck!

## References

[1] Steam Community :: Guide :: YOMI Hustle Basics for Beginners (VERY OUT OF DATE). (2023, February 3). *Steamcommunity.com*. Retrieved from https://steamcommunity.com/sharedfiles/filedetails/?id=2928043089

