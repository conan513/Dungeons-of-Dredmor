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

// Reconstructed class: LineBreakTickerEntry
class LineBreakTickerEntry : public TickerEntry {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: LineBreakTickerEntry::Width() (Address: 0x50fe50)
    // Slot [ 1]: LineBreakTickerEntry::Height() (Address: 0x50fe60)
    // Slot [ 2]: LineBreakTickerEntry::Render() (Address: 0x50fe70)
    // Slot [ 3]: LineBreakTickerEntry::BreakAfter() (Address: 0x50fe80)

    // --- Member Functions ---
    // Methods
    // Address: 0x50fe80
    // Signature: LineBreakTickerEntry::BreakAfter()
    /* auto */ BreakAfter();

    // Address: 0x50fe50
    // Signature: LineBreakTickerEntry::Width()
    /* auto */ Width();

    // Address: 0x50fe60
    // Signature: LineBreakTickerEntry::Height()
    /* auto */ Height();

    // Address: 0x50fe70
    // Signature: LineBreakTickerEntry::Render()
    /* auto */ Render();

};
