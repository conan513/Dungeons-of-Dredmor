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

// Reconstructed class: SimpleProperty
class SimpleProperty : public Property {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x6257e0
    // Signature: SimpleProperty::SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&)
    /* auto */ SetFrom(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&);

};
