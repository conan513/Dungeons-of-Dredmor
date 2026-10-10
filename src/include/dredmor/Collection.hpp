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

// Reconstructed class: Collection
class Collection {
public:
    // --- Member Functions ---
    // Constructors
    // Collection::Collection(_IO_FILE*)  [0x637380]
    Collection(_IO_FILE*);
    // Collection::Collection()  [0x636e80]
    Collection();

    // Methods
    // Address: 0x637020
    // Signature: Collection::At(unsigned int)
    /* auto */ At(unsigned int);

    // Address: 0x637270
    // Signature: Collection::Add(std::string)
    /* auto */ Add(std::string);

    // Address: 0x636f00
    // Signature: Collection::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x637080
    // Signature: Collection::Size()
    /* auto */ Size();

    // Address: 0x636ea0
    // Signature: Collection::Contains(std::string)
    /* auto */ Contains(std::string);

};
