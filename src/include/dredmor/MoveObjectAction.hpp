#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "ObjectAction.hpp"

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

// Reconstructed class: MoveObjectAction
class MoveObjectAction : public ObjectAction {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: ObjectAction::PerformIn(int) (Address: 0x614fb0)
    // Slot [ 1]: RoomAction::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x616a30)
    // Slot [ 2]: MoveObjectAction::UpdateReadWriter(XMLReadWriter&) (Address: 0x6162f0)
    // Slot [ 3]: RoomAction::SetDocs(std::string) (Address: 0x614d80)
    // Slot [ 4]: RoomAction::WriteDocs(_IO_FILE*) (Address: 0x616970)
    // Slot [ 5]: MoveObjectAction::PerformOnObjectIn(GameObj*, int) (Address: 0x614d10)

    // --- Member Functions ---
    // Methods
    // Address: 0x6162f0
    // Signature: MoveObjectAction::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x614d10
    // Signature: MoveObjectAction::PerformOnObjectIn(GameObj*, int)
    /* auto */ PerformOnObjectIn(GameObj*, int);

};
