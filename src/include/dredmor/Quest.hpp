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

// Reconstructed class: Quest
class Quest {
public:
    // --- Member Functions ---
    // Constructors
    // Quest::Quest()  [0x41bf20]
    Quest();

    // Methods
    // Address: 0x41cc00
    // Signature: Quest::AnnounceMiscClicked(Misc*)
    /* auto */ AnnounceMiscClicked(Misc*);

    // Address: 0x41c010
    // Signature: Quest::MediateQuestPointers()
    /* auto */ MediateQuestPointers();

    // Address: 0x41c830
    // Signature: Quest::AnnounceMonsterKilled(Monster*)
    /* auto */ AnnounceMonsterKilled(Monster*);

    // Address: 0x41b540
    // Signature: Quest::Load(_IO_FILE*)
    /* auto */ Load(_IO_FILE*);

    // Address: 0x41bba0
    // Signature: Quest::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

};
