# YOMI Hustle Core Mechanics

This document outlines the core gameplay mechanics of "Your Only Move Is HUSTLE" based on community guides and tutorials. This information will be used to create a detailed game design document.

## Core Gameplay Loop

The core gameplay loop involves a turn-based system where both players select their moves simultaneously. The game then plays out the results of these decisions in a real-time sequence. The primary objective is to anticipate the opponent's actions and choose moves that will result in a favorable outcome, leading to a combo and ultimately, victory.

## Key Mechanics

### Free Cancels

*   **Description**: Players have a limited number of "Free Cancels" per match, which allows them to cancel a selected move into another move before it is executed. This provides an opportunity to react to an opponent's action and change strategy.
*   **Resource**: Free Cancels are a finite resource, typically represented by two crosses under the health bar. They regenerate upon hitting the opponent or being hit.

### Whiff Cancels

*   **Description**: If a player's move misses the opponent (a "whiff"), they can cancel the recovery animation of the move into a limited set of other actions. This consumes a significant portion of the BURST meter.
*   **Resource**: Whiff Cancels use the BURST meter.

### Burst

*   **Description**: A defensive mechanic that allows a player to break out of an opponent's combo. This consumes the entire BURST meter.
*   **Resource**: The BURST meter, which fills up as a player takes damage.
*   **Counterplay**: Bursts can be baited and parried by the opponent, leaving the bursting player vulnerable to a longer, more damaging combo.

### Directional Influence (DI)

*   **Description**: A defensive mechanic that allows a player to alter their trajectory and knockback when hit by an opponent's attack. By inputting a direction on the DI wheel, players can try to escape combos or position themselves more favorably.
*   **Application**: DI is applied on every hit of a multi-hit move, making it a crucial element for escaping long combos.

### Super Meter

*   **Description**: A meter that fills up as a player deals and takes damage. It can be used to perform powerful special moves.
*   **Resource**: The Super meter, which is divided into bars. The "Hustle" move can be used to increase the super meter.



## Advanced Combo Mechanics

### Hitstun

*   All attacks apply hitstun, during which the opponent cannot act (except via Burst).
*   Hitstun duration is move-dependent and decreases with repeated use in a combo.
*   Counter hits add 8 extra frames of hitstun.
*   Airborne players receive an additional frame of hitstun.

### Cancels

*   Most grounded attacks are hit-cancellable into other attacks, defensive options, or jumps (but not dashes).
*   Air attacks can cancel into air options (Double Jump, Airdash, Teleport, etc.).
*   Special cancellable moves can generally cancel into supers or defensive options.
*   Super cancellable moves typically only cancel into supers.
*   Choosing `[HOLD]` on a hit cancel allows the move to complete its duration, after which all normal options become available.

### Launchers

*   Certain attacks always launch the opponent airborne.
*   After 6 grounded hits, the 7th hit in a ground combo is forced to launch.

### Knockdowns and Restands

*   If a player lands during hitstun from a move with the knockdown property, they are knocked down and gain access to getup options.
*   Hard knockdowns result in automatic getup after 30 frames.
*   If a move lacks knockdown, the opponent enters a 3-frame inactionable landing state, during which they can be hit for a combo continuation.
*   **Restands**: Hitting an opponent as they land during an air combo transitions them back into a grounded combo. The timing for restands varies based on whether the landing move had knockdown.

### Directional Influence (DI) Enhancements

*   DI influences both position and knockback velocity within a combo. Its effectiveness increases with combo scaling.
*   On the ground, only horizontal DI is applied. DI away from a corner forces knockback out of the corner.
*   DI aims to make combos harder to follow up or less damaging, rather than instantly ending them like Burst.

### Other Advanced Techniques

*   **Wall Bounce**: Hitting a wall in air hitstun causes a bounce and 2 extra frames of hitstun.
*   **Wall Splat**: Certain moves can cause a wall splat, leading to a special animation and potential for easy restands.
*   **Instant Cancel**: Costs 1 bar of super meter to become fully actionable, usable on most hit-cancellable attacks.
*   **Burst Cancel**: Spends Burst meter to cancel an attack into an offensive burst, resetting combo proration and pushback.

## Health and Damage

### Damage Scaling

*   Damage reduces with each hit in a combo, following a specific formula, maxing out at 20% after 15 hits.
*   **Proration**: Modifies combo damage based on the starting move, with negative proration allowing unscaled hits.
*   **Minimum Damage**: Certain moves guarantee a minimum damage output regardless of scaling.

## Super Meter Management

*   Meter is gained through moves, whiffs, movement, parries, and taunts, with various modifiers affecting its accumulation.
*   **Combo Scaling**: Affects meter gain, reducing it as combos lengthen.
*   **Sadness**: A mechanic that can affect meter gain under specific conditions.

