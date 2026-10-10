# Dungeons of Dredmor - Forráskód Visszafejtési Projekt (Reverse Engineering)

Ez a repó a **Dungeons of Dredmor** (Gaslamp Games) natív Linux 64-bites futtatható állományának (`Dredmor-amd64`) visszafejtésére, osztályhierarchiájának rekonstruálására és C++ forráskódjának visszaállítására szolgál.

---

## 🎯 Legfontosabb felfedezések a binárisról

A játék Linuxos binárisa (`Dredmor-amd64`) **nincs strip-elve (unstripped)**, ami rendkívüli előny a visszafejtés szempontjából:
1. **Teljes szimbólumtábla**:
   - **4 219 funkció** eredeti demangled névvel és paraméterlistával (pl. `Player::TakeDamage(int, std::string, int, bool)`).
   - **1 520 globális és statikus változó** (pl. `itemDB`, `monDB`, `abilityDB`, `achievementList`).
2. **C++ RTTI (Run-Time Type Information)**:
   - A GCC/Itanium C++ ABI `typeinfo` struktúrákból **176 osztály öröklődési lánca** 100%-os pontossággal kinyerhető.
3. **Virtuális metódustáblák (vtables)**:
   - **195 osztály vtable-je** hiánytalanul tartalmazza az összes virtuális függvény slotot a pontos memóriacímeikkel és felülbírálásaikkal.
4. **Eredeti forrásfájl-struktúra**:
   - A bináris sztringjeiben és `STT_FILE` szimbólumaiban megőrződött **mind a 145 eredeti forrásfájl neve** (pl. `player.cpp`, `monster.cpp`, `combat.cpp`, `level.cpp`, `roomTemplate.cpp`, `astar.cpp`, `spells.cpp`).
   - Eredeti build útvonal: `/var/lib/jenkins/jobs/Dredmor_Linux_RELEASE/workspace/`

---

## 🏗️ Alapvető Osztályhierarchia (OOP Model)

A játék egy tiszta, objektumorientált polimorfikus rendszert használ:

```
Serializable
 └── GameObj
      ├── Hittable
      │    ├── Player
      │    └── Monster
      ├── Item
      │    ├── Armour
      │    ├── Food
      │    ├── Gem
      │    └── Wand
      ├── Blocker
      │    └── Clock
      ├── Activatable
      ├── Door
      ├── Chest / EvilChest
      ├── Anvil
      └── Lever
```

Külső beágyazott könyvtárak:
- **Ablakkezelés és grafika**: SDL 1.2, OpenGL
- **Hang**: OpenAL
- **Fájlrendszer / Archívumok**: PhysicsFS (`physfs.c`)
- **Tömörítés**: zlib (`adler32.c`, `inflate.c`, `deflate.c`)
- **XML elemzés**: Expat (`xmlparse.c`)
- **Betűtípusok**: SDL_ttf
- **Képbetöltés**: stb_image

---

## 🛠️ Eszköztár (`tools/`)

A projekt automata elemző és generáló szkriptekkel érkezik:

### 1. `tools/extract_symbols.py`
Kiolvassa az összes szimbólumot, RTTI öröklődést, vtable slotot és forrásfájl-hivatkozást a binárisból:
```bash
python3 tools/extract_symbols.py
```
Kimenet:
- `docs/symbol_analysis.json` (teljes géppel feldolgozható szimbólumtérkép)
- `docs/classes.md` (táblázatos osztályösszesítő)

### 2. `tools/generate_headers.py`
Legenerálja a C++ header fájlokat (`.hpp`) a kinyert osztálystruktúrákból:
```bash
python3 tools/generate_headers.py
```
Kimenet:
- `src/include/dredmor/*.hpp` (237 osztály C++ fejléce az eredeti vtable slotokkal és szignatúrákkal)

### 3. `tools/disassemble_func.py`
Interaktív disassembler bármely függvényhez név vagy cím alapján:
```bash
python3 tools/disassemble_func.py "Player::TakeDamage"
```

---

## 📂 Mappa struktúra

```
├── CMakeLists.txt              # C++ projekt és ellenőrző build konfiguráció
├── docs/
│   ├── classes.md              # Rekonstruált osztályhierarchia dokumentáció
│   └── symbol_analysis.json    # Kinyert szimbólumok, vtable slotok és típusok
├── src/
│   └── include/
│       └── dredmor/            # 237 db generált C++ header (.hpp)
├── tools/
│   ├── extract_symbols.py      # ELF szimbólum- és RTTI elemző
│   ├── generate_headers.py     # C++ header generátor
│   └── disassemble_func.py     # Függvény disassembler
└── .gitignore                  # A médiafájlok és binárisok kiszűrésére
```

---

## 🚀 Következő lépések

1. **Ghidra / IDA projekt létrehozása**: A `docs/symbol_analysis.json` segítségével közvetlenül betölthetők a struktúrák és függvények.
2. **Maglogika dekompilálása**: A `src/` alatt a kritikus alrendszerek (`combat.cpp`, `player.cpp`, `level.cpp`) dekompilálása és C++-ra történő visszaírása.
3. **Modell- és adatstruktúrák visszafejtése**: A mentési/betöltési formátum (`Save` / `Load` metódusok) és a `DredmorSchema.xsd` XML adatbázisok összekapcsolása.
