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

// Reconstructed class: Sprite
class Sprite {
public:
    // --- Member Functions ---
    // Destructors
    // Sprite::~Sprite()  [0x51f830]
    virtual ~Sprite();

    // Methods
    // Address: 0x4c34d0
    // Signature: Sprite::FromSurface(SDL_Surface*)
    /* auto */ FromSurface(SDL_Surface*);

    // Address: 0x4c5b70
    // Signature: Sprite::LoadPNGSeries(char const*, int, int, int, int)
    /* auto */ LoadPNGSeries(char const*, int, int, int, int);

    // Address: 0x4c4ad0
    // Signature: Sprite::Load(char const*, char const*, int, int, int)
    /* auto */ Load(char const*, char const*, int, int, int);

    // Address: 0x4c5ec0
    // Signature: Sprite::DrawAt(int, int, int)
    /* auto */ DrawAt(int, int, int);

    // Address: 0x4c3560
    // Signature: Sprite::LoadPNG(char const*, int)
    /* auto */ LoadPNG(char const*, int);

    // Address: 0x4c3d30
    // Signature: Sprite::LoadXML(char const*, int, int)
    /* auto */ LoadXML(char const*, int, int);

};
