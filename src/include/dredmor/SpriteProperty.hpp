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

// Reconstructed class: SpriteProperty
class SpriteProperty : public Property {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: SpriteProperty::Set(std::string) (Address: 0x624340)
    // Slot [ 1]: SpriteProperty::SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&) (Address: 0x627480)
    // Slot [ 2]: Property::IsRequired() (Address: 0x629b30)
    // Slot [ 3]: SpriteProperty::type_name() (Address: 0x629be0)
    // Slot [ 4]: Property::SetDocs(std::string) (Address: 0x6242d0)
    // Slot [ 5]: SpriteProperty::WriteDocs(_IO_FILE*) (Address: 0x624a80)

    // --- Member Functions ---
    // Constructors
    // SpriteProperty::SpriteProperty(std::string, SpriteRecord*, PropertyRequirement, bool*)  [0x625160]
    SpriteProperty(std::string, SpriteRecord*, PropertyRequirement, bool*);
    // SpriteProperty::SpriteProperty(std::string, std::string*, std::string*, int*, int*, int*, bool*, PropertyRequirement, bool*)  [0x625040]
    SpriteProperty(std::string, std::string*, std::string*, int*, int*, int*, bool*, PropertyRequirement, bool*);

    // Methods
    // Address: 0x624340
    // Signature: SpriteProperty::Set(std::string)
    /* auto */ Set(std::string);

    // Address: 0x627480
    // Signature: SpriteProperty::SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&)
    /* auto */ SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&);

    // Address: 0x629be0
    // Signature: SpriteProperty::type_name()
    /* auto */ type_name();

    // Address: 0x624a80
    // Signature: SpriteProperty::WriteDocs(_IO_FILE*)
    /* auto */ WriteDocs(_IO_FILE*);

};
