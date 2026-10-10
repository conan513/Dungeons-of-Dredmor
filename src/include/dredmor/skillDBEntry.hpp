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

// Reconstructed class: skillDBEntry
class skillDBEntry {
public:
    // --- Member Functions ---
    // Destructors
    // skillDBEntry::~skillDBEntry()  [0x5935d0]
    virtual ~skillDBEntry();

    // Methods
    // Address: 0x48fd50
    // Signature: skillDBEntry::GetZorkmidCost()
    /* auto */ GetZorkmidCost();

    // Address: 0x48fc60
    // Signature: skillDBEntry::MPCost()
    /* auto */ MPCost();

};
