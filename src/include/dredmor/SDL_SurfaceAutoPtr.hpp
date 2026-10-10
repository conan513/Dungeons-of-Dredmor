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

// Reconstructed class: SDL_SurfaceAutoPtr
class SDL_SurfaceAutoPtr {
public:
    // --- Member Functions ---
    // Constructors
    // SDL_SurfaceAutoPtr::SDL_SurfaceAutoPtr(SDL_Surface*)  [0x4c1620]
    SDL_SurfaceAutoPtr(SDL_Surface*);

    // Destructors
    // SDL_SurfaceAutoPtr::~SDL_SurfaceAutoPtr()  [0x4c1630]
    virtual ~SDL_SurfaceAutoPtr();

};
