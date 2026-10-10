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

// Reconstructed class: AStarSquare
class AStarSquare : public aiNode {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: AStarSquare::getDistance(aiNode const*) (Address: 0x44e270)
    // Slot [ 1]: AStarSquare::getCost() (Address: 0x44cde0)
    // Slot [ 2]: AStarSquare::getEdgeCount() const (Address: 0x44ca90)
    // Slot [ 3]: AStarSquare::getEdge(int) const (Address: 0x44cba0)

    // --- Member Functions ---
    // Methods
    // Address: 0x44e270
    // Signature: AStarSquare::getDistance(aiNode const*)
    /* auto */ getDistance(aiNode const*);

    // Address: 0x44cde0
    // Signature: AStarSquare::getCost()
    /* auto */ getCost();

    // Address: 0x44ca90
    // Signature: AStarSquare::getEdgeCount() const
    /* auto */ getEdgeCount();

    // Address: 0x44cba0
    // Signature: AStarSquare::getEdge(int) const
    /* auto */ getEdge(int);

};
