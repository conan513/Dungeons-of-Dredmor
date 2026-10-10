#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "CustomBlockerRecord.hpp"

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

// Reconstructed class: RoomClockRecord
class RoomClockRecord : public CustomBlockerRecord {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: RoomClockRecord::UpdateReadWriter(XMLReadWriter&) (Address: 0x61e880)
    // Slot [ 1]: RoomObjectRecord::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x622cd0)
    // Slot [ 2]: RoomClockRecord::CreateInLevel(int, int, Level*) (Address: 0x61bee0)
    // Slot [ 3]: RoomClockRecord::UpdateInLevel(int, int, Level*) (Address: 0x61b640)
    // Slot [ 4]: RoomClockRecord::_FinalizeInLevel(GameObj*, int, int, Level*) (Address: 0x6214f0)
    // Slot [ 5]: RoomObjectRecord::SetDocs(std::string) (Address: 0x61b620)
    // Slot [ 6]: RoomObjectRecord::WriteDocs(_IO_FILE*) (Address: 0x622c20)

    // --- Member Functions ---
    // Constructors
    // RoomClockRecord::RoomClockRecord()  [0x621d20]
    RoomClockRecord();

    // Methods
    // Address: 0x61bee0
    // Signature: RoomClockRecord::CreateInLevel(int, int, Level*)
    /* auto */ CreateInLevel(int, int, Level*);

    // Address: 0x61b640
    // Signature: RoomClockRecord::UpdateInLevel(int, int, Level*)
    /* auto */ UpdateInLevel(int, int, Level*);

    // Address: 0x6214f0
    // Signature: RoomClockRecord::_FinalizeInLevel(GameObj*, int, int, Level*)
    /* auto */ _FinalizeInLevel(GameObj*, int, int, Level*);

    // Address: 0x61e880
    // Signature: RoomClockRecord::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

};
