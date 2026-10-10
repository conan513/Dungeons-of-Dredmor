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

// Reconstructed class: MenagerieCell
class MenagerieCell : public CollectionsCell {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: MenagerieCell::render(int, int) (Address: 0x63adb0)
    // Slot [ 1]: MenagerieCell::injectMouseOver(int, int) (Address: 0x637f30)

    // --- Member Functions ---
    // Constructors
    // MenagerieCell::MenagerieCell(monDBEntry*, int)  [0x6387b0]
    MenagerieCell(monDBEntry*, int);

    // Methods
    // Address: 0x637f30
    // Signature: MenagerieCell::injectMouseOver(int, int)
    /* auto */ injectMouseOver(int, int);

    // Address: 0x63adb0
    // Signature: MenagerieCell::render(int, int)
    /* auto */ render(int, int);

};
