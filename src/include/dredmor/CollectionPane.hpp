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

// Reconstructed class: CollectionPane
class CollectionPane {
public:
    // --- Member Functions ---
    // Constructors
    // CollectionPane::CollectionPane(CollectionType)  [0x63b660]
    CollectionPane(CollectionType);

    // Destructors
    // CollectionPane::~CollectionPane()  [0x638dc0]
    virtual ~CollectionPane();

    // Methods
    // Address: 0x638f30
    // Signature: CollectionPane::TotalHeight()
    /* auto */ TotalHeight();

    // Address: 0x639150
    // Signature: CollectionPane::InjectMousePosition(int, int)
    /* auto */ InjectMousePosition(int, int);

    // Address: 0x6390f0
    // Signature: CollectionPane::Up()
    /* auto */ Up();

    // Address: 0x639020
    // Signature: CollectionPane::Down()
    /* auto */ Down();

    // Address: 0x638e50
    // Signature: CollectionPane::Render()
    /* auto */ Render();

    // Address: 0x639010
    // Signature: CollectionPane::CanGoUp()
    /* auto */ CanGoUp();

    // Address: 0x638f90
    // Signature: CollectionPane::CanGoDown()
    /* auto */ CanGoDown();

};
