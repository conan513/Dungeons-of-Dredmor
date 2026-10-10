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

// Reconstructed class: StringProperty
class StringProperty : public SimpleProperty {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: StringProperty::Set(std::string) (Address: 0x6242f0)
    // Slot [ 1]: SimpleProperty::SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&) (Address: 0x6257e0)
    // Slot [ 2]: Property::IsRequired() (Address: 0x629b30)
    // Slot [ 3]: StringProperty::type_name() (Address: 0x629b40)
    // Slot [ 4]: Property::SetDocs(std::string) (Address: 0x6242d0)
    // Slot [ 5]: Property::WriteDocs(_IO_FILE*) (Address: 0x624c70)

    // --- Member Functions ---
    // Methods
    // Address: 0x6242f0
    // Signature: StringProperty::Set(std::string)
    /* auto */ Set(std::string);

    // Address: 0x629b40
    // Signature: StringProperty::type_name()
    /* auto */ type_name();

};
