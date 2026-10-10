# Dungeons of Dredmor - Reimplementation & Porting Architecture

Ez a dokumentum bemutatja a játék visszafejtésének és modern motorokba (**Web / TypeScript** vagy **Godot Engine 4**) történő átültetésének stratégiáját.

---

## 🏛️ Rendszerarchitektúra: Leválasztott Mag (Decoupled Core)

A modern játékfejlesztési gyakorlat szerint a körökre osztott roguelike játékokat érdemes **megjelenítéstől független állapotgépként (Headless Simulation)** megvalósítani.

```
┌─────────────────────────────────────────────────────────────┐
│                      JÁTÉK MAG (Core Engine)                │
│  - Grid / Térkép állapot (Tiles, Objects, Doors)            │
│  - Entitás-kezelő (Player, Monster, Stats, Buffs)           │
│  - Körszimuláció (Turn State Machine)                       │
│  - Harcrendszer és Sebbzéskalkuláció (Combat Pipeline)       │
│  - A* Útvonalkeresés és Szörny AI (AStarSquare, AI)         │
│  - Adatmodellek (data/json/ - Items, Spells, Skills)        │
└──────────────────────────────┬──────────────────────────────┘
                               │ Események (State Diff / Events)
             ┌─────────────────┴─────────────────┐
             ▼                                   ▼
┌─────────────────────────────┐     ┌─────────────────────────────┐
│        WEB FRONTEND         │     │        GODOT 4 ENGINE       │
│  - TypeScript / Vite        │     │  - C# / GDScript            │
│  - Canvas / Pixi.js / WebGL │     │  - TileMapLayer (Dungeon)   │
│  - HTML5 UI (Inventory/HUD) │     │  - AnimatedSprite2D         │
│  - WebAudio (SFX, Tunes)    │     │  - Control Nodes (GUI)      │
└─────────────────────────────┘     └─────────────────────────────┘
```

---

## ⚔️ Visszafejtési Prioritások (Mi van a C++ binárisban?)

Míg az adatok (`items`, `spells`, `skills`, `monsters`) már kinyerve rendelkezésre állnak a `data/json/` mappában, az alábbi logikai mechanizmusok a `Dredmor-amd64` binárisból fejtendők vissza:

| Alrendszer | C++ Forrás / Függvények | Leírás |
| :--- | :--- | :--- |
| **Harci Pipeline** | `combat.cpp`<br>`DoCombat`, `DoCombatDamage`<br>`DoSpellDamage`, `TakeDamage` | Kritikus találat, kitérés (dodge), blokkolás (block), ellenállások és páncél abszorpció pontos képletei. |
| **Kazamata Generálás**| `roomTemplate.cpp`, `level.cpp`<br>`Level::GenerateDungeon` | Hogyan választja ki és rendezi el a `rooms.xml`-ből a szobákat, és köti össze folyosókkal/ajtókkal. |
| **Körök Állapotgépe**| `game.cpp`, `player.cpp`<br>`GameTick`, `PostGameTick` | Játékos cselekvés $\rightarrow$ környezeti sebzés $\rightarrow$ szörnyek lépése $\rightarrow$ buff időzítők lejárata. |
| **Látómező (FOV)** | `vis.cpp`, `Level::CalcVisibility` | Line of Sight / Shadowcasting algoritmus (mit lát a játékos a ködben). |
| **Szörny AI** | `monster.cpp`, `astar.cpp`<br>`Monster::Update`, `Monster::AttackTarget` | Szörny agresszió, távolsági támadás, varázslatok elsütésének feltételei. |

---

## 🗃️ Asset Pipeline (Grafika és Hang)

1. **Sprite-ok és Animációk**:
   - A `sprites/` mappában lévő több ezer `.xml` fájl (pl. `sprites/hero/*.xml`) tartalmazza a kockák sorrendjét, a késleltetést (`delay`) és az anchor pontokat.
   - Egy egyszerű konverterrel ezek közvetlenül Godot `SpriteFrames` vagy Web sprite atlasz formátumra hozhatók.
2. **Hangok és Zene**:
   - A hangok standard WAV és OGG formátumban állnak rendelkezésre (`sfx/`, `tunes/`).
