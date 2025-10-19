# Testing & QA Checklist: YOMIH-like Fighting Game

**Author**: Manus AI  
**Date**: October 19, 2025  
**Version**: 1.0

## Overview

This document provides a comprehensive testing checklist for the YOMIH-like turn-based fighting game prototype. It covers functional testing, UI/UX testing, performance testing, and edge case testing.

## Pre-Testing Setup

- [ ] Ensure the development server is running (`pnpm dev`).
- [ ] Clear browser cache and cookies.
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge).
- [ ] Test on different screen resolutions (desktop, tablet, mobile).
- [ ] Ensure no console errors or warnings.

## Functional Testing

### Game Initialization

- [ ] Home page loads correctly with "Start Game" button.
- [ ] Clicking "Start Game" navigates to the game page.
- [ ] Game canvas renders with correct dimensions (1200x600).
- [ ] Both stick figures render correctly on the canvas.
- [ ] Health bars display correctly for both players (100/100).
- [ ] Super Meter displays correctly (0/100).
- [ ] Burst Meter displays correctly (100/100).
- [ ] Game phase displays as "PLANNING" on initialization.
- [ ] Timer starts at 10 seconds for Planning Phase.

### Planning Phase

- [ ] Planning Phase lasts exactly 10 seconds.
- [ ] Player 1 can select moves from the control panel.
- [ ] Player 2 can select moves from the control panel.
- [ ] Selected move is highlighted in the UI.
- [ ] Selected move text updates in real-time.
- [ ] DI X-axis slider works correctly (-1 to 1).
- [ ] DI Y-axis slider works correctly (-1 to 1).
- [ ] DI values display correctly in the UI.
- [ ] Timer counts down correctly.
- [ ] Phase automatically transitions to "EXECUTION" when timer reaches 0.

### Execution Phase

- [ ] Execution Phase lasts exactly 3 seconds.
- [ ] Both players' selected moves are locked in.
- [ ] Stick figures execute their selected moves.
- [ ] Movement moves cause characters to move forward/backward.
- [ ] Attack moves trigger hit detection.
- [ ] Successful hits deal correct damage.
- [ ] Health decreases correctly after a hit.
- [ ] Hitstun is applied to the hit character.
- [ ] Hit character is pushed back by knockback.
- [ ] Game log displays hit messages correctly.
- [ ] Super Meter increases for both players on hit.
- [ ] Phase transitions to "RESOLUTION" when timer reaches 0.

### Resolution Phase

- [ ] Resolution Phase lasts exactly 1 second.
- [ ] Game state is preserved correctly.
- [ ] Characters' selected moves are cleared.
- [ ] Phase transitions back to "PLANNING" when timer reaches 0.
- [ ] New round begins with fresh Planning Phase.

### Hit Detection & Damage

- [ ] Light Punch deals 5 damage on hit.
- [ ] Medium Punch deals 10 damage on hit.
- [ ] Heavy Punch deals 20 damage on hit.
- [ ] Hits only register when characters are within range (~80 pixels).
- [ ] Hits do not register if opponent is already in hitstun.
- [ ] Multiple hits in one turn are possible (e.g., Light Punch followed by another Light Punch).
- [ ] Damage is applied immediately on hit.
- [ ] Health cannot go below 0.
- [ ] Health cannot exceed maximum (100).

### Hitstun & Knockback

- [ ] Light Punch applies 8 frames of hitstun.
- [ ] Medium Punch applies 12 frames of hitstun.
- [ ] Heavy Punch applies 16 frames of hitstun.
- [ ] Hitstun prevents the character from acting.
- [ ] Knockback pushes the character away from the opponent.
- [ ] Knockback velocity decays over time (friction).
- [ ] Character position is clamped to canvas bounds.
- [ ] Knockback direction is correct (away from attacker).

### Meter Management

- [ ] Super Meter increases by 5 on successful attack.
- [ ] Super Meter increases by 10 when hit.
- [ ] Super Meter does not exceed 100.
- [ ] Burst Meter starts at 100.
- [ ] Burst Meter is available for use.
- [ ] Free Cancels display correctly (2 available).

### Movement

- [ ] Move Forward moves character to the right (if facing right).
- [ ] Move Forward moves character to the left (if facing left).
- [ ] Move Backward moves character away from opponent.
- [ ] Movement speed is consistent (3 pixels/frame).
- [ ] Characters cannot move outside canvas bounds.

### Blocking & Defense

- [ ] Block move can be selected.
- [ ] Block move executes without errors.
- [ ] (Note: Full blocking mechanics not implemented in prototype)

### Burst

- [ ] Burst move can be selected.
- [ ] Burst move executes without errors.
- [ ] (Note: Full Burst mechanics not fully implemented in prototype)

## UI/UX Testing

### Control Panel Layout

- [ ] Player 1 control panel is on the left side.
- [ ] Player 2 control panel is on the right side.
- [ ] Move buttons are clearly visible and clickable.
- [ ] DI sliders are clearly visible and functional.
- [ ] Selected move text is readable.
- [ ] DI values are displayed with correct precision (1 decimal place).

### Visual Feedback

- [ ] Stick figures are clearly visible on the canvas.
- [ ] Health bars update in real-time.
- [ ] Super Meter updates in real-time.
- [ ] Burst Meter updates in real-time.
- [ ] Game phase text is readable.
- [ ] Timer is readable and updates correctly.
- [ ] Game log displays messages clearly.
- [ ] Hit effects (color change) are visible.

### Responsive Design

- [ ] Game canvas scales appropriately on different screen sizes.
- [ ] Control panels are readable on tablet screens.
- [ ] Control panels are usable on mobile screens (if applicable).
- [ ] No horizontal scrolling is required on desktop.
- [ ] Text is readable on all screen sizes.

### Color & Contrast

- [ ] Health bars are clearly visible (green for healthy, orange for low).
- [ ] Super Meter (blue) is distinguishable from Burst Meter (red).
- [ ] Text has sufficient contrast against the background.
- [ ] Hit characters turn red for visual feedback.

## Performance Testing

### Frame Rate

- [ ] Game runs at 60 FPS consistently.
- [ ] No frame drops during normal gameplay.
- [ ] No frame drops during hit detection.
- [ ] Canvas rendering is smooth.

### Memory Usage

- [ ] Memory usage is stable during gameplay.
- [ ] No memory leaks after extended play sessions.
- [ ] Game loop does not accumulate unused objects.

### Load Time

- [ ] Home page loads in under 2 seconds.
- [ ] Game page loads in under 2 seconds.
- [ ] No lag when switching between pages.

## Edge Case Testing

### Boundary Conditions

- [ ] Characters cannot move outside canvas bounds (x: 0-1200, y: 0-600).
- [ ] Health cannot go below 0 or above 100.
- [ ] Super Meter cannot exceed 100.
- [ ] Burst Meter cannot exceed 100.
- [ ] Hitstun cannot be negative.

### Simultaneous Actions

- [ ] Both players can attack at the same time.
- [ ] Both players can move at the same time.
- [ ] Both players can be in hitstun simultaneously.
- [ ] Both players can hit each other in the same frame.

### Rapid Input

- [ ] Rapidly clicking move buttons does not cause errors.
- [ ] Rapidly adjusting DI sliders does not cause errors.
- [ ] Switching moves multiple times during Planning Phase works correctly.

### Extreme Values

- [ ] DI values at extremes (-1, -1) and (1, 1) work correctly.
- [ ] Characters at opposite ends of the canvas can still hit each other.
- [ ] Very high damage values (if implemented) are handled correctly.

## Browser Compatibility

- [ ] Chrome (latest version)
- [ ] Firefox (latest version)
- [ ] Safari (latest version)
- [ ] Edge (latest version)
- [ ] Mobile browsers (if applicable)

## Accessibility Testing

- [ ] All buttons are keyboard accessible.
- [ ] Tab navigation works correctly.
- [ ] Color is not the only indicator of state (e.g., health bars have text).
- [ ] Text is readable without zooming.
- [ ] Game log is readable and scrollable.

## Bug Reporting Template

When testing, use this template to report bugs:

```
**Bug Title**: [Brief description]

**Severity**: Critical / High / Medium / Low

**Steps to Reproduce**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected Result**: [What should happen]

**Actual Result**: [What actually happened]

**Screenshots/Videos**: [Attach if applicable]

**Environment**: 
- Browser: [Chrome/Firefox/Safari/Edge]
- OS: [Windows/Mac/Linux]
- Screen Resolution: [e.g., 1920x1080]
```

## Known Issues & Limitations

### Current Limitations

- [ ] Blocking mechanics are not fully implemented.
- [ ] Burst mechanics are not fully implemented.
- [ ] Free Cancels are not implemented.
- [ ] Whiff Cancels are not implemented.
- [ ] Advanced combo mechanics (launchers, restands, wall bounces) are not implemented.
- [ ] Damage scaling and proration are not implemented.
- [ ] Directional Influence is captured but not fully integrated into knockback calculations.
- [ ] No sound effects or music.
- [ ] No animation beyond basic movement.
- [ ] Single-player mode only (no multiplayer).
- [ ] No AI opponent.
- [ ] No replay system.

### Planned Enhancements

- [ ] Implement full Burst mechanics.
- [ ] Implement Free Cancels.
- [ ] Implement advanced combo system.
- [ ] Add sound effects and music.
- [ ] Add character animations.
- [ ] Implement multiplayer support.
- [ ] Add AI opponent.
- [ ] Add replay system.
- [ ] Add character roster.
- [ ] Implement ranking system.

## Sign-Off

- [ ] All critical bugs have been fixed.
- [ ] All high-priority bugs have been addressed.
- [ ] Game is playable from start to finish.
- [ ] No console errors or warnings.
- [ ] Performance is acceptable.
- [ ] UI/UX is intuitive and responsive.

**Tester Name**: _______________  
**Date**: _______________  
**Status**: [ ] Pass [ ] Fail

---

## References

[1] Steam Community :: Guide :: YOMI Hustle Basics for Beginners (VERY OUT OF DATE). (2023, February 3). *Steamcommunity.com*. Retrieved from https://steamcommunity.com/sharedfiles/filedetails/?id=2928043089

