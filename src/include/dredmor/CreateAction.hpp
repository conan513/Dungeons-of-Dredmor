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

// Reconstructed class: CreateAction
class CreateAction : public RoomAction {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: CreateAction::PerformIn(int) (Address: 0x614d50)
    // Slot [ 1]: CreateAction::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x616c10)
    // Slot [ 2]: CreateAction::UpdateReadWriter(XMLReadWriter&) (Address: 0x615300)
    // Slot [ 3]: RoomAction::SetDocs(std::string) (Address: 0x614d80)
    // Slot [ 4]: RoomAction::WriteDocs(_IO_FILE*) (Address: 0x616970)

    // --- Member Functions ---
    // Methods
    // Address: 0x616c10
    // Signature: CreateAction::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >)
    /* auto */ ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >);

    // Address: 0x615300
    // Signature: CreateAction::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x614d50
    // Signature: CreateAction::PerformIn(int)
    /* auto */ PerformIn(int);

};
