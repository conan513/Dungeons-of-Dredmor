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

// Reconstructed class: SpellAction
class SpellAction : public RoomAction {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: SpellAction::PerformIn(int) (Address: 0x614da0)
    // Slot [ 1]: SpellAction::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x616ac0)
    // Slot [ 2]: SpellAction::UpdateReadWriter(XMLReadWriter&) (Address: 0x615590)
    // Slot [ 3]: RoomAction::SetDocs(std::string) (Address: 0x614d80)
    // Slot [ 4]: RoomAction::WriteDocs(_IO_FILE*) (Address: 0x616970)

    // --- Member Functions ---
    // Methods
    // Address: 0x616ac0
    // Signature: SpellAction::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >)
    /* auto */ ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >);

    // Address: 0x615590
    // Signature: SpellAction::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x614da0
    // Signature: SpellAction::PerformIn(int)
    /* auto */ PerformIn(int);

};
