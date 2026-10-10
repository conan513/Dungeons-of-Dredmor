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

// Reconstructed class: Ability
class Ability {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x58ad50
    // Signature: Ability::IsMeleeAbility()
    /* auto */ IsMeleeAbility();

    // Address: 0x5893f0
    // Signature: Ability::PlayerHasAbility()
    /* auto */ PlayerHasAbility();

    // Address: 0x5892c0
    // Signature: Ability::InMatrix(int)
    /* auto */ InMatrix(int);

};
