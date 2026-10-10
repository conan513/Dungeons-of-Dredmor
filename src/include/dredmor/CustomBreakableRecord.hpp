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

// Reconstructed class: CustomBreakableRecord
class CustomBreakableRecord : public CustomRecord {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: CustomBreakableRecord::UpdateReadWriter(XMLReadWriter&) (Address: 0x61eff0)
    // Slot [ 1]: RoomObjectRecord::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x622cd0)
    // Slot [ 2]: CustomBreakableRecord::CreateInLevel(int, int, Level*) (Address: 0x6217c0)
    // Slot [ 3]: CustomBreakableRecord::UpdateInLevel(int, int, Level*) (Address: 0x61bca0)
    // Slot [ 4]: CustomRecord::_FinalizeInLevel(GameObj*, int, int, Level*) (Address: 0x621400)
    // Slot [ 5]: RoomObjectRecord::SetDocs(std::string) (Address: 0x61b620)
    // Slot [ 6]: RoomObjectRecord::WriteDocs(_IO_FILE*) (Address: 0x622c20)

    // --- Member Functions ---
    // Constructors
    // CustomBreakableRecord::CustomBreakableRecord()  [0x621c30]
    CustomBreakableRecord();

    // Methods
    // Address: 0x6217c0
    // Signature: CustomBreakableRecord::CreateInLevel(int, int, Level*)
    /* auto */ CreateInLevel(int, int, Level*);

    // Address: 0x61bca0
    // Signature: CustomBreakableRecord::UpdateInLevel(int, int, Level*)
    /* auto */ UpdateInLevel(int, int, Level*);

    // Address: 0x61eff0
    // Signature: CustomBreakableRecord::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

};
