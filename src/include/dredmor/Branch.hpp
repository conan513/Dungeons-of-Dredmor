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

// Reconstructed class: Branch
class Branch {
public:
    // --- Member Functions ---
    // Constructors
    // Branch::Branch()  [0x4b8c50]
    Branch();

    // Methods
    // Address: 0x4b8960
    // Signature: Branch::TileAnimTick(int)
    /* auto */ TileAnimTick(int);

    // Address: 0x4b8a80
    // Signature: Branch::GetTile(std::string const&)
    /* auto */ GetTile(std::string const&);

    // Address: 0x4b8b70
    // Signature: Branch::GetTileID(int, int, bool, bool)
    /* auto */ GetTileID(int, int, bool, bool);

};
