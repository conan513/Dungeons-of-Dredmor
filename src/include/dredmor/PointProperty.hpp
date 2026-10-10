#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "Property.hpp"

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

// Reconstructed class: PointProperty
class PointProperty : public Property {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: PointProperty::Set(std::string) (Address: 0x624350)
    // Slot [ 1]: PointProperty::SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&) (Address: 0x625ce0)
    // Slot [ 2]: Property::IsRequired() (Address: 0x629b30)
    // Slot [ 3]: PointProperty::type_name() (Address: 0x629bc0)
    // Slot [ 4]: Property::SetDocs(std::string) (Address: 0x6242d0)
    // Slot [ 5]: PointProperty::WriteDocs(_IO_FILE*) (Address: 0x624b80)

    // --- Member Functions ---
    // Methods
    // Address: 0x624350
    // Signature: PointProperty::Set(std::string)
    /* auto */ Set(std::string);

    // Address: 0x625ce0
    // Signature: PointProperty::SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&)
    /* auto */ SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&);

    // Address: 0x629bc0
    // Signature: PointProperty::type_name()
    /* auto */ type_name();

    // Address: 0x624b80
    // Signature: PointProperty::WriteDocs(_IO_FILE*)
    /* auto */ WriteDocs(_IO_FILE*);

};
