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

// Reconstructed class: PlayerKeyBinding
class PlayerKeyBinding {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x56c6c0
    // Signature: PlayerKeyBinding::MatchesSym(SDL_keysym&)
    /* auto */ MatchesSym(SDL_keysym&);

    // Address: 0x56cde0
    // Signature: PlayerKeyBinding::SetFromKeysym(SDL_keysym&)
    /* auto */ SetFromKeysym(SDL_keysym&);

    // Address: 0x56c6e0
    // Signature: PlayerKeyBinding::MatchesSymAndMod(SDL_keysym&)
    /* auto */ MatchesSymAndMod(SDL_keysym&);

    // Address: 0x56c750
    // Signature: PlayerKeyBinding::ValuePrettyPrinted()
    /* auto */ ValuePrettyPrinted();

    // Address: 0x56cc90
    // Signature: PlayerKeyBinding::XMLString()
    /* auto */ XMLString();

};
