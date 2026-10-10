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

// Reconstructed class: AchievementInfo
class AchievementInfo {
public:
    // --- Member Functions ---
    // Constructors
    // AchievementInfo::AchievementInfo(std::string, std::string, bool, bool, std::string, std::string, int) [clone .clone.75]  [0x408ab0]
    AchievementInfo(std::string, std::string, bool, bool, std::string, std::string, int);

    // Destructors
    // AchievementInfo::~AchievementInfo()  [0x419900]
    virtual ~AchievementInfo();

};
