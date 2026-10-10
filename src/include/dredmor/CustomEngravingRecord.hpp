#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "CustomRecord.hpp"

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

// Reconstructed class: CustomEngravingRecord
class CustomEngravingRecord : public CustomRecord {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: CustomRecord::UpdateReadWriter(XMLReadWriter&) (Address: 0x61dd30)
    // Slot [ 1]: RoomObjectRecord::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x622cd0)
    // Slot [ 2]: CustomEngravingRecord::CreateInLevel(int, int, Level*) (Address: 0x61c3f0)
    // Slot [ 3]: CustomEngravingRecord::UpdateInLevel(int, int, Level*) (Address: 0x61ba60)
    // Slot [ 4]: CustomRecord::_FinalizeInLevel(GameObj*, int, int, Level*) (Address: 0x621400)
    // Slot [ 5]: RoomObjectRecord::SetDocs(std::string) (Address: 0x61b620)
    // Slot [ 6]: RoomObjectRecord::WriteDocs(_IO_FILE*) (Address: 0x622c20)

    // --- Member Functions ---
    // Methods
    // Address: 0x61c3f0
    // Signature: CustomEngravingRecord::CreateInLevel(int, int, Level*)
    /* auto */ CreateInLevel(int, int, Level*);

    // Address: 0x61ba60
    // Signature: CustomEngravingRecord::UpdateInLevel(int, int, Level*)
    /* auto */ UpdateInLevel(int, int, Level*);

};
