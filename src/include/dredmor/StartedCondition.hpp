#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "ObjectCondition.hpp"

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

// Reconstructed class: StartedCondition
class StartedCondition : public ObjectCondition {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: ObjectCondition::IsPositiveIn(int) (Address: 0x617cd0)
    // Slot [ 1]: RoomCondition::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x61a7b0)
    // Slot [ 2]: StartedCondition::UpdateReadWriter(XMLReadWriter&) (Address: 0x6193e0)
    // Slot [ 3]: RoomCondition::SetDocs(std::string) (Address: 0x617920)
    // Slot [ 4]: RoomCondition::WriteDocs(_IO_FILE*) (Address: 0x61a6f0)
    // Slot [ 5]: StartedCondition::IsPositiveForObject(GameObj*, int) (Address: 0x617a50)

    // --- Member Functions ---
    // Constructors
    // StartedCondition::StartedCondition()  [0x619d60]
    StartedCondition();

    // Methods
    // Address: 0x6193e0
    // Signature: StartedCondition::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x617a50
    // Signature: StartedCondition::IsPositiveForObject(GameObj*, int)
    /* auto */ IsPositiveForObject(GameObj*, int);

};
