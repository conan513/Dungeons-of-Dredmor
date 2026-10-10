#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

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

// Reconstructed class: RoomCondition
class RoomCondition {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x61a7b0
    // Signature: RoomCondition::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >)
    /* auto */ ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >);

    // Address: 0x617da0
    // Signature: RoomCondition::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x617920
    // Signature: RoomCondition::SetDocs(std::string)
    /* auto */ SetDocs(std::string);

    // Address: 0x61a6f0
    // Signature: RoomCondition::WriteDocs(_IO_FILE*)
    /* auto */ WriteDocs(_IO_FILE*);

};
