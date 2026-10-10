#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "RoomObjectRecord.hpp"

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

// Reconstructed class: RoomLootRecord
class RoomLootRecord : public RoomObjectRecord {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: RoomLootRecord::UpdateReadWriter(XMLReadWriter&) (Address: 0x620950)
    // Slot [ 1]: RoomObjectRecord::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x622cd0)
    // Slot [ 2]: RoomLootRecord::CreateInLevel(int, int, Level*) (Address: 0x621600)
    // Slot [ 3]: RoomLootRecord::UpdateInLevel(int, int, Level*) (Address: 0x61b7c0)
    // Slot [ 4]: RoomObjectRecord::_FinalizeInLevel(GameObj*, int, int, Level*) (Address: 0x621330)
    // Slot [ 5]: RoomObjectRecord::SetDocs(std::string) (Address: 0x61b620)
    // Slot [ 6]: RoomObjectRecord::WriteDocs(_IO_FILE*) (Address: 0x622c20)

    // --- Member Functions ---
    // Methods
    // Address: 0x621600
    // Signature: RoomLootRecord::CreateInLevel(int, int, Level*)
    /* auto */ CreateInLevel(int, int, Level*);

    // Address: 0x61b7c0
    // Signature: RoomLootRecord::UpdateInLevel(int, int, Level*)
    /* auto */ UpdateInLevel(int, int, Level*);

    // Address: 0x620950
    // Signature: RoomLootRecord::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

};
