#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

// Forward declarations for referenced types
class GameObj;
class Hittable;
class Player;
class Monster;
class Item;
class Level;
class Buff;
class Room;
class ModEntry;

// Reconstructed class: Buff
class Buff {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Buff::~Buff() (Address: 0x4cf6c0)
    // Slot [ 1]: Buff::~Buff() (Address: 0x4cfd50)

    // --- Member Functions ---
    // Constructors
    // Buff::Buff(_IO_FILE*)  [0x4d2cb0]
    Buff(_IO_FILE*);
    // Buff::Buff(Buff const&)  [0x496ab0]
    Buff(Buff const&);
    // Buff::Buff(std::string, std::string)  [0x4cfd70]
    Buff(std::string, std::string);

    // Destructors
    // Buff::~Buff()  [0x4cfd50]
    virtual ~Buff();
    // Buff::~Buff()  [0x4cf6c0]
    virtual ~Buff();

    // Methods
    // Address: 0x4da000
    // Signature: Buff::BuffTooltip()
    /* auto */ BuffTooltip();

    // Address: 0x4da010
    // Signature: Buff::GetZorkmidUpkeep()
    /* auto */ GetZorkmidUpkeep();

    // Address: 0x4d0780
    // Signature: Buff::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

};
