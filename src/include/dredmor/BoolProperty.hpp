#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "SimpleProperty.hpp"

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

// Reconstructed class: BoolProperty
class BoolProperty : public SimpleProperty {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: BoolProperty::Set(std::string) (Address: 0x624300)
    // Slot [ 1]: SimpleProperty::SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&) (Address: 0x6257e0)
    // Slot [ 2]: Property::IsRequired() (Address: 0x629b30)
    // Slot [ 3]: BoolProperty::type_name() (Address: 0x629ba0)
    // Slot [ 4]: Property::SetDocs(std::string) (Address: 0x6242d0)
    // Slot [ 5]: Property::WriteDocs(_IO_FILE*) (Address: 0x624c70)

    // --- Member Functions ---
    // Methods
    // Address: 0x624300
    // Signature: BoolProperty::Set(std::string)
    /* auto */ Set(std::string);

    // Address: 0x629ba0
    // Signature: BoolProperty::type_name()
    /* auto */ type_name();

};
