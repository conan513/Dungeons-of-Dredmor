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

// Reconstructed class: Square
class Square {
public:
    // --- Member Functions ---
    // Destructors
    // Square::~Square()  [0x482dc0]
    virtual ~Square();

    // Methods
    // Address: 0x47fa40
    // Signature: Square::RemoveObject(GameObj*)
    /* auto */ RemoveObject(GameObj*);

    // Address: 0x4743e0
    // Signature: Square::Load(_IO_FILE*)
    /* auto */ Load(_IO_FILE*);

    // Address: 0x474800
    // Signature: Square::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

};
