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

// Reconstructed class: ObjectCondition
class ObjectCondition : public RoomCondition {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: ObjectCondition::IsPositiveIn(int) (Address: 0x617cd0)
    // Slot [ 1]: RoomCondition::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x61a7b0)
    // Slot [ 2]: ObjectCondition::UpdateReadWriter(XMLReadWriter&) (Address: 0x618710)
    // Slot [ 3]: RoomCondition::SetDocs(std::string) (Address: 0x617920)
    // Slot [ 4]: RoomCondition::WriteDocs(_IO_FILE*) (Address: 0x61a6f0)
    // Slot [ 5]: ObjectCondition::IsPositiveForObject(GameObj*, int) (Address: 0x61b600)

    // --- Member Functions ---
    // Constructors
    // ObjectCondition::ObjectCondition()  [0x619d10]
    ObjectCondition();

    // Methods
    // Address: 0x617cd0
    // Signature: ObjectCondition::IsPositiveIn(int)
    /* auto */ IsPositiveIn(int);

    // Address: 0x618710
    // Signature: ObjectCondition::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x61b600
    // Signature: ObjectCondition::IsPositiveForObject(GameObj*, int)
    /* auto */ IsPositiveForObject(GameObj*, int);

};
