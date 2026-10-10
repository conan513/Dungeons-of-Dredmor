#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "TickerEntry.hpp"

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

// Reconstructed class: TextTickerEntry
class TextTickerEntry : public TickerEntry {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: TextTickerEntry::Width() (Address: 0x50feb0)
    // Slot [ 1]: TextTickerEntry::Height() (Address: 0x50ff60)
    // Slot [ 2]: TextTickerEntry::Render() (Address: 0x50ff10)
    // Slot [ 3]: TickerEntry::BreakAfter() (Address: 0x4f8fe0)

    // --- Member Functions ---
    // Constructors
    // TextTickerEntry::TextTickerEntry(std::string, SDL_Color*)  [0x50ff80]
    TextTickerEntry(std::string, SDL_Color*);

    // Methods
    // Address: 0x50feb0
    // Signature: TextTickerEntry::Width()
    /* auto */ Width();

    // Address: 0x50ff60
    // Signature: TextTickerEntry::Height()
    /* auto */ Height();

    // Address: 0x50ff10
    // Signature: TextTickerEntry::Render()
    /* auto */ Render();

};
