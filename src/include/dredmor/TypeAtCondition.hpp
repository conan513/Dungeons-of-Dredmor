#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "RoomCondition.hpp"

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

// Reconstructed class: TypeAtCondition
class TypeAtCondition : public RoomCondition {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: TypeAtCondition::IsPositiveIn(int) (Address: 0x619b10)
    // Slot [ 1]: RoomCondition::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x61a7b0)
    // Slot [ 2]: TypeAtCondition::UpdateReadWriter(XMLReadWriter&) (Address: 0x618030)
    // Slot [ 3]: RoomCondition::SetDocs(std::string) (Address: 0x617920)
    // Slot [ 4]: RoomCondition::WriteDocs(_IO_FILE*) (Address: 0x61a6f0)

    // --- Member Functions ---
    // Methods
    // Address: 0x619b10
    // Signature: TypeAtCondition::IsPositiveIn(int)
    /* auto */ IsPositiveIn(int);

    // Address: 0x618030
    // Signature: TypeAtCondition::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

};
