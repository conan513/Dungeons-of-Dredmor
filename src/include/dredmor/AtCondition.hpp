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

// Reconstructed class: AtCondition
class AtCondition : public ObjectCondition {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: ObjectCondition::IsPositiveIn(int) (Address: 0x617cd0)
    // Slot [ 1]: RoomCondition::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x61a7b0)
    // Slot [ 2]: AtCondition::UpdateReadWriter(XMLReadWriter&) (Address: 0x619900)
    // Slot [ 3]: RoomCondition::SetDocs(std::string) (Address: 0x617920)
    // Slot [ 4]: RoomCondition::WriteDocs(_IO_FILE*) (Address: 0x61a6f0)
    // Slot [ 5]: AtCondition::IsPositiveForObject(GameObj*, int) (Address: 0x617840)

    // --- Member Functions ---
    // Constructors
    // AtCondition::AtCondition()  [0x619dc0]
    AtCondition();

    // Methods
    // Address: 0x619900
    // Signature: AtCondition::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x617840
    // Signature: AtCondition::IsPositiveForObject(GameObj*, int)
    /* auto */ IsPositiveForObject(GameObj*, int);

};
