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

// Reconstructed class: Crust
class Crust {
public:
    // --- Member Functions ---
    // Constructors
    // Crust::Crust()  [0x46c940]
    Crust();

    // Destructors
    // Crust::~Crust()  [0x443660]
    virtual ~Crust();

    // Methods
    // Address: 0x46f5a0
    // Signature: Crust::newUnstablePower()
    /* auto */ newUnstablePower();

    // Address: 0x46cd20
    // Signature: Crust::getPowerDescription()
    /* auto */ getPowerDescription();

    // Address: 0x470130
    // Signature: Crust::Load(_IO_FILE*)
    /* auto */ Load(_IO_FILE*);

    // Address: 0x46c9b0
    // Signature: Crust::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x46eb30
    // Signature: Crust::getText()
    /* auto */ getText();

    // Address: 0x470080
    // Signature: Crust::addCrust(std::string)
    /* auto */ addCrust(std::string);

};
