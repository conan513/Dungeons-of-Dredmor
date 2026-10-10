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

// Reconstructed class: IconTickerEntry
class IconTickerEntry : public TickerEntry {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: IconTickerEntry::Width() (Address: 0x50fe90)
    // Slot [ 1]: IconTickerEntry::Height() (Address: 0x50fea0)
    // Slot [ 2]: IconTickerEntry::Render() (Address: 0x50fed0)
    // Slot [ 3]: TickerEntry::BreakAfter() (Address: 0x4f8fe0)

    // --- Member Functions ---
    // Methods
    // Address: 0x50fe90
    // Signature: IconTickerEntry::Width()
    /* auto */ Width();

    // Address: 0x50fea0
    // Signature: IconTickerEntry::Height()
    /* auto */ Height();

    // Address: 0x50fed0
    // Signature: IconTickerEntry::Render()
    /* auto */ Render();

};
