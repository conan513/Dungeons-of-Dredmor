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

// Reconstructed class: Property
class Property {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x629b30
    // Signature: Property::IsRequired()
    /* auto */ IsRequired();

    // Address: 0x6242d0
    // Signature: Property::SetDocs(std::string)
    /* auto */ SetDocs(std::string);

    // Address: 0x624c70
    // Signature: Property::WriteDocs(_IO_FILE*)
    /* auto */ WriteDocs(_IO_FILE*);

};
