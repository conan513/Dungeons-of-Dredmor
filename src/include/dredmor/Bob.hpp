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

// Reconstructed class: Bob
class Bob {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Bob::~Bob() (Address: 0x45cbb0)
    // Slot [ 1]: Bob::~Bob() (Address: 0x45cc50)

    // --- Member Functions ---
    // Constructors
    // Bob::Bob()  [0x45c8a0]
    Bob();

    // Destructors
    // Bob::~Bob()  [0x45cc50]
    virtual ~Bob();
    // Bob::~Bob()  [0x45cbb0]
    virtual ~Bob();

    // Methods
    // Address: 0x45ccf0
    // Signature: Bob::AddToSquare(int, int)
    /* auto */ AddToSquare(int, int);

    // Address: 0x45c980
    // Signature: Bob::ForceHighlight()
    /* auto */ ForceHighlight();

    // Address: 0x45c910
    // Signature: Bob::RemoveFromAttachedSquares()
    /* auto */ RemoveFromAttachedSquares();

    // Address: 0x45c9e0
    // Signature: Bob::Draw()
    /* auto */ Draw();

    // Address: 0x45caa0
    // Signature: Bob::Update(int)
    /* auto */ Update(int);

    // Address: 0x45ca90
    // Signature: Bob::Highlight()
    /* auto */ Highlight();

};
