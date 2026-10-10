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

// Reconstructed class: CustomRecord
class CustomRecord : public RoomObjectRecord {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: CustomRecord::UpdateReadWriter(XMLReadWriter&) (Address: 0x61dd30)
    // Slot [ 1]: RoomObjectRecord::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x622cd0)
    // Slot [ 2]: RoomObjectRecord::CreateInLevel(int, int, Level*) (Address: 0x623b90)
    // Slot [ 3]: RoomObjectRecord::UpdateInLevel(int, int, Level*) (Address: 0x623b80)
    // Slot [ 4]: CustomRecord::_FinalizeInLevel(GameObj*, int, int, Level*) (Address: 0x621400)
    // Slot [ 5]: RoomObjectRecord::SetDocs(std::string) (Address: 0x61b620)
    // Slot [ 6]: RoomObjectRecord::WriteDocs(_IO_FILE*) (Address: 0x622c20)

    // --- Member Functions ---
    // Methods
    // Address: 0x621400
    // Signature: CustomRecord::_FinalizeInLevel(GameObj*, int, int, Level*)
    /* auto */ _FinalizeInLevel(GameObj*, int, int, Level*);

    // Address: 0x61dd30
    // Signature: CustomRecord::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

};
