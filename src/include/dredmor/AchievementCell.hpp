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

// Reconstructed class: AchievementCell
class AchievementCell : public CollectionsCell {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: AchievementCell::render(int, int) (Address: 0x638050)
    // Slot [ 1]: AchievementCell::injectMouseOver(int, int) (Address: 0x637f40)

    // --- Member Functions ---
    // Constructors
    // AchievementCell::AchievementCell(AchievementInfo)  [0x639450]
    AchievementCell(AchievementInfo);

    // Methods
    // Address: 0x637f40
    // Signature: AchievementCell::injectMouseOver(int, int)
    /* auto */ injectMouseOver(int, int);

    // Address: 0x638050
    // Signature: AchievementCell::render(int, int)
    /* auto */ render(int, int);

};
