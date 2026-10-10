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

// Reconstructed class: RoomLeverRecord
class RoomLeverRecord : public RoomObjectRecord {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: RoomLeverRecord::UpdateReadWriter(XMLReadWriter&) (Address: 0x61d0b0)
    // Slot [ 1]: RoomObjectRecord::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x622cd0)
    // Slot [ 2]: RoomLeverRecord::CreateInLevel(int, int, Level*) (Address: 0x61c050)
    // Slot [ 3]: RoomLeverRecord::UpdateInLevel(int, int, Level*) (Address: 0x61b700)
    // Slot [ 4]: RoomObjectRecord::_FinalizeInLevel(GameObj*, int, int, Level*) (Address: 0x621330)
    // Slot [ 5]: RoomObjectRecord::SetDocs(std::string) (Address: 0x61b620)
    // Slot [ 6]: RoomObjectRecord::WriteDocs(_IO_FILE*) (Address: 0x622c20)

    // --- Member Functions ---
    // Methods
    // Address: 0x61c050
    // Signature: RoomLeverRecord::CreateInLevel(int, int, Level*)
    /* auto */ CreateInLevel(int, int, Level*);

    // Address: 0x61b700
    // Signature: RoomLeverRecord::UpdateInLevel(int, int, Level*)
    /* auto */ UpdateInLevel(int, int, Level*);

    // Address: 0x61d0b0
    // Signature: RoomLeverRecord::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

};
