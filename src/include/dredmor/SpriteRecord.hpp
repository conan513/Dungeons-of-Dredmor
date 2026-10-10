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

// Reconstructed class: SpriteRecord
class SpriteRecord {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: SpriteRecord::Sprite() (Address: 0x624450)
    // Slot [ 1]: SpriteRecord::Save(_IO_FILE*) (Address: 0x6244a0)
    // Slot [ 2]: SpriteRecord::Load(_IO_FILE*) (Address: 0x624d50)

    // --- Member Functions ---
    // Destructors
    // SpriteRecord::~SpriteRecord()  [0x4cc4a0]
    virtual ~SpriteRecord();

    // Methods
    // Address: 0x624d50
    // Signature: SpriteRecord::Load(_IO_FILE*)
    /* auto */ Load(_IO_FILE*);

    // Address: 0x6244a0
    // Signature: SpriteRecord::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x624450
    // Signature: SpriteRecord::Sprite()
    /* auto */ Sprite();

};
