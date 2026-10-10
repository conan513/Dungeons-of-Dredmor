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

// Reconstructed class: ObjectAction
class ObjectAction : public RoomAction {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: ObjectAction::PerformIn(int) (Address: 0x614fb0)
    // Slot [ 1]: RoomAction::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x616a30)
    // Slot [ 2]: ObjectAction::UpdateReadWriter(XMLReadWriter&) (Address: 0x615b90)
    // Slot [ 3]: RoomAction::SetDocs(std::string) (Address: 0x614d80)
    // Slot [ 4]: RoomAction::WriteDocs(_IO_FILE*) (Address: 0x616970)

    // --- Member Functions ---
    // Methods
    // Address: 0x615b90
    // Signature: ObjectAction::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x614fb0
    // Signature: ObjectAction::PerformIn(int)
    /* auto */ PerformIn(int);

};
