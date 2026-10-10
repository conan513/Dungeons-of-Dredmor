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

// Reconstructed class: RoomAction
class RoomAction {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x616a30
    // Signature: RoomAction::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >)
    /* auto */ ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >);

    // Address: 0x614d00
    // Signature: RoomAction::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x614d80
    // Signature: RoomAction::SetDocs(std::string)
    /* auto */ SetDocs(std::string);

    // Address: 0x616970
    // Signature: RoomAction::WriteDocs(_IO_FILE*)
    /* auto */ WriteDocs(_IO_FILE*);

};
