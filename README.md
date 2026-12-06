# Paradisio-City-Hub

# 🌆 Paradisio City Hub

> **Welcome to the City.** This is the central repository for the Paradisio universe, a collection of calm, atmospheric games tied together by the Edencore neural engine.

## 🏙️ The Vision
Paradisio is not just a single game; it is a living city. The **Hub** acts as the launcher, the economy, and the shared brain for all games. Players can move seamlessly between the quiet pond, the racing hills, and the radio station, carrying their Bond, their currency, and their EdenCells with them.

## 🧠 The EdenCells
At the heart of Paradisio are the **EdenCells**. These are tiny neural networks that live in your device. They do not just track scores; they learn. They feel the user's mood (via the `VibeEngine`), they learn the phone's environment (via sensors), and they adapt the games to fit the player.

## 💰 The Economy ($LUMEN)
Paradisio has a self-contained, fictional cryptocurrency called **$LUMEN** (or EdenShards). It is mined by playing the games. The calmer you play, the more you earn. This currency can be spent in the Hub to unlock new cars, new fish skins, or new biomes. It is stored in a local `wallet.js` file using `localStorage`.

## 🎮 The Games
1.  **Heron & Pond:** A quiet, tense survival game where you are a goldfish dodging a heron. Built with the `VibeEngine` and the Council of Creatures.
2.  **Hillside Hustle:** A racing game through the golden hills of Paradisio. *(Coming Soon)*
3.  **Breeze Radio:** An ambient soundscape and music player for the city. *(Coming Soon)*

## 🎨 Art Style: PFLV
**Paradisio Flat-Lit Vector (PFLV)** is the official art style. 
*   **Flat Colors:** No complex textures.
*   **Warm Lighting:** Golden hour, twilight, and neon glows.
*   **Soft Shadows:** Clean, geometric shapes.
*   **No Outlines:** The shapes define the edges.

## 📁 Directory Structure
```text
www/
  index.html       # The Hub Menu
  hub.js           # The Hub Canvas Renderer
  style.css        # Hub Styling
  wallet.js        # The $LUMEN Economy
  edencells.js     # The Shared Neural Brain
  
  assets/          # Global Paradisio Assets
    images/
    audio/
    
  games/
    heron/         # Heron & Pond Game
    hillside/      # Hillside Hustle Game
    breeze/        # Breeze Radio

