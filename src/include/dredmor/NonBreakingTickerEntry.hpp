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

// Reconstructed class: NonBreakingTickerEntry
class NonBreakingTickerEntry : public TickerEntry {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: NonBreakingTickerEntry::Width() (Address: 0x50fce0)
    // Slot [ 1]: NonBreakingTickerEntry::Height() (Address: 0x50fd40)
    // Slot [ 2]: NonBreakingTickerEntry::Render() (Address: 0x50fdc0)
    // Slot [ 3]: TickerEntry::BreakAfter() (Address: 0x4f8fe0)

    // --- Member Functions ---
    // Methods
    // Address: 0x50fce0
    // Signature: NonBreakingTickerEntry::Width()
    /* auto */ Width();

    // Address: 0x50fd40
    // Signature: NonBreakingTickerEntry::Height()
    /* auto */ Height();

    // Address: 0x50fdc0
    // Signature: NonBreakingTickerEntry::Render()
    /* auto */ Render();

    // Address: 0x510e40
    // Signature: NonBreakingTickerEntry::push_back(TickerEntry*)
    /* auto */ push_back(TickerEntry*);

};
