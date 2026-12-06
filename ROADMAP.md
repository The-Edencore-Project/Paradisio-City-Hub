
---

### 📄 File: `ROADMAP.md`
```markdown
# 🗺️ Paradisio City Hub — Roadmap

> **Core Rule:** Build slowly, test thoroughly, and preserve the calm, gentle atmosphere above all else.

## 🏗️ Phase 1: The Foundation (Current)
- [x] Create the `Paradisio-City-Hub` repository.
- [x] Build the Hub menu UI (PFLV style).
- [x] Set up the Capacitor APK build workflow.
- [ ] Add placeholder screens for Hillside Hustle and Breeze Radio.
- [ ] Create the Global `www/assets/` folder for shared Paradisio assets.

## 🧠 Phase 2: The Brain & The Wallet
- [ ] Create `www/edencells.js` to store the neural net state across games.
- [ ] Create `www/wallet.js` to handle the $LUMEN cryptocurrency.
- [ ] Update the Hub UI to display the player's $LUMEN balance.

## 🐟 Phase 3: Porting Heron & Pond
- [ ] Move the `Heron-Pond-3` code into `www/games/heron/`.
- [ ] Update the Heron & Pond `VibeEngine` to read/write to the global `edencells.js`.
- [ ] Update the Heron & Pond game to award $LUMEN for collecting lilies.
- [ ] Ensure the Heron & Pond touch controls work inside the Hub APK.

## 🚗 Phase 4: Hillside Hustle
- [ ] Begin development on the racing game.
- [ ] Use the $LUMEN wallet to unlock new cars.
- [ ] Use the EdenCells to adjust the race difficulty based on player mood.

## 📻 Phase 5: Breeze Radio
- [ ] Build the ambient music player.
- [ ] Tie the music to the time of day and the mood of the EdenCells.

## 🪷 Phase 6: The Council & The Biomes
- [ ] Flesh out the 17 dialogue files for the Council.
- [ ] Implement the 4 biomes (Lagoon, Shore, Twilight, Deep) in Heron & Pond.
- [ ] Add the Heron and Pike predators back into the game.

## ⚡ Technical Rules
1. **No `ctx.rotate()` for sprites:** Use the 512 math and frame-swapping.
2. **Talk Priority:** `talk_timer` must be checked before blinking.
3. **Ghost Bubbles:** Set alpha to 0 and size to (0,0) to clear the canvas.
4. **Full File Builds:** Always use complete file replacements, never partial snippets.