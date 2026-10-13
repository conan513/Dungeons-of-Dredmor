# Dungeons of Dredmor Fidelity Guidelines

Minden fejlesztési és portolási lépésnél kötelező a legszigorúbb hűség a Gaslamp Games eredeti **Dungeons of Dredmor** játékához (referencia: `Dredmor-amd64` Linux x86_64 ELF bináris, `src/include/dredmor/*.hpp` rekonstruált C++ osztályok, és a hivatalos XML adatbázisok: `itemDB.xml`, `monDB.xml`, `skillDB.xml`, `spellDB.xml`, `rooms.xml`, `branchDB.xml`, `craftDB.xml`):

1. **Grafika és Renderelés:**
   - Kizárólag az eredeti játék spritjai, méretei és animációi használhatók.
   - A dungeon elemei szigorúan a `tilesets/` (32x32 csempék, pl. `basic.png`) és `dungeon/` atlaszokból jönnek, az eredeti `branchDB.xml` szerinti koordináta-térképezéssel.
   - A menük, gombok, panelek elhelyezkedése (64px fejléc, 800x536 sepia színpad, gombpozíciók) szigorúan a natív bináris disszasszemblált elrendezését követi.

2. **Játékmechanika & Számítások:**
   - Statisztikák (Burliness, Sagacity, Nimbleness, Caddishness, Savvy, Armor, Magic Resistance) az eredeti formulák szerint számolódnak.
   - Sebzéstípusok: Crushing, Slashing, Piercing, Conflagratory, Voltaic, Hyperborean, Acidic, Toxic, Necromantic, Aethereal, Celestial, Transmutative.
   - A tárgyak kategóriái, szintjei, árai, slotjai és hatásai 1:1-ben az `itemDB.xml`-ből származnak.
   - Szörnyek szintjei, tulajdonságai és viselkedése a `monDB.xml` szerint működik.
   - Szakértelmek (Skills & Spells) a `skillDB.xml` és `spellDB.xml` definíciói alapján épülnek fel.

3. **Interakciók & Entitások:**
   - Krong Üllője (`Anvil.hpp`), Lutefisk Isten Szobra (`LutefiskStatue.hpp`), Brax Boltos (`Shopkeeper.hpp`, `ShopPedestal.hpp`), Csapdák, Étkészletek/BBQ, Alchímia és Barkácsolás (`craftDB.xml`).
   - Hangeffektusok: szigorúan az eredeti `sfx/` fájlok (`.wav`).
