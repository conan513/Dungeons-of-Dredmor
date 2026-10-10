#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "RoomAction.hpp"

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

// Reconstructed class: ShowTickerTextAction
class ShowTickerTextAction : public RoomAction {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: ShowTickerTextAction::PerformIn(int) (Address: 0x614e80)
    // Slot [ 1]: RoomAction::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x616a30)
    // Slot [ 2]: ShowTickerTextAction::UpdateReadWriter(XMLReadWriter&) (Address: 0x615070)
    // Slot [ 3]: RoomAction::SetDocs(std::string) (Address: 0x614d80)
    // Slot [ 4]: RoomAction::WriteDocs(_IO_FILE*) (Address: 0x616970)

    // --- Member Functions ---
    // Methods
    // Address: 0x615070
    // Signature: ShowTickerTextAction::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x614e80
    // Signature: ShowTickerTextAction::PerformIn(int)
    /* auto */ PerformIn(int);

};
