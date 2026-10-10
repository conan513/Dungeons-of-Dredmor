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

// Reconstructed class: ItemCell
class ItemCell : public CollectionsCell {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: ItemCell::render(int, int) (Address: 0x637fe0)
    // Slot [ 1]: ItemCell::injectMouseOver(int, int) (Address: 0x638710)

    // --- Member Functions ---
    // Constructors
    // ItemCell::ItemCell(itemDBEntry*)  [0x638bc0]
    ItemCell(itemDBEntry*);

    // Destructors
    // ItemCell::~ItemCell()  [0x638c30]
    virtual ~ItemCell();

    // Methods
    // Address: 0x638710
    // Signature: ItemCell::injectMouseOver(int, int)
    /* auto */ injectMouseOver(int, int);

    // Address: 0x637fe0
    // Signature: ItemCell::render(int, int)
    /* auto */ render(int, int);

};
