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

// Reconstructed class: ToolkitEntry
class ToolkitEntry {
public:
    // --- Member Functions ---
    // Constructors
    // ToolkitEntry::ToolkitEntry()  [0x5ce8c0]
    ToolkitEntry();

    // Destructors
    // ToolkitEntry::~ToolkitEntry()  [0x5ce960]
    virtual ~ToolkitEntry();

    // Methods
    // Address: 0x5d4d90
    // Signature: ToolkitEntry::DoCrafting(CraftEntry*)
    /* auto */ DoCrafting(CraftEntry*);

    // Address: 0x5d2260
    // Signature: ToolkitEntry::HandleItem(Item*)
    /* auto */ HandleItem(Item*);

    // Address: 0x5d5cd0
    // Signature: ToolkitEntry::HandleMouseClick(int, int)
    /* auto */ HandleMouseClick(int, int);

    // Address: 0x5d17d0
    // Signature: ToolkitEntry::Draw()
    /* auto */ Draw();

};
