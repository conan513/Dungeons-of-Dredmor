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

// Reconstructed class: ScopedFClose
class ScopedFClose {
public:
    // --- Member Functions ---
    // Destructors
    // ScopedFClose::~ScopedFClose()  [0x4a9fd0]
    virtual ~ScopedFClose();

    // Methods
    // Address: 0x4a9ff0
    // Signature: ScopedFClose::CloseNow()
    /* auto */ CloseNow();

};
