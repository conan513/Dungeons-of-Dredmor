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

// Reconstructed class: RoomRecord
class RoomRecord {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x4316e0
    // Signature: RoomRecord::Load(_IO_FILE*)
    /* auto */ Load(_IO_FILE*);

    // Address: 0x430430
    // Signature: RoomRecord::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

};
