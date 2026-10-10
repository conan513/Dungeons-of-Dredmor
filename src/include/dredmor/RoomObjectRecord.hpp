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

// Reconstructed class: RoomObjectRecord
class RoomObjectRecord {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: RoomObjectRecord::UpdateReadWriter(XMLReadWriter&) (Address: 0x61c770)
    // Slot [ 1]: RoomObjectRecord::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >) (Address: 0x622cd0)
    // Slot [ 2]: RoomObjectRecord::CreateInLevel(int, int, Level*) (Address: 0x623b90)
    // Slot [ 3]: RoomObjectRecord::UpdateInLevel(int, int, Level*) (Address: 0x623b80)
    // Slot [ 4]: RoomObjectRecord::_FinalizeInLevel(GameObj*, int, int, Level*) (Address: 0x621330)
    // Slot [ 5]: RoomObjectRecord::SetDocs(std::string) (Address: 0x61b620)
    // Slot [ 6]: RoomObjectRecord::WriteDocs(_IO_FILE*) (Address: 0x622c20)

    // --- Member Functions ---
    // Destructors
    // RoomObjectRecord::~RoomObjectRecord()  [0x623be0]
    virtual ~RoomObjectRecord();

    // Methods
    // Address: 0x623b90
    // Signature: RoomObjectRecord::CreateInLevel(int, int, Level*)
    /* auto */ CreateInLevel(int, int, Level*);

    // Address: 0x623b80
    // Signature: RoomObjectRecord::UpdateInLevel(int, int, Level*)
    /* auto */ UpdateInLevel(int, int, Level*);

    // Address: 0x621330
    // Signature: RoomObjectRecord::_FinalizeInLevel(GameObj*, int, int, Level*)
    /* auto */ _FinalizeInLevel(GameObj*, int, int, Level*);

    // Address: 0x622cd0
    // Signature: RoomObjectRecord::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >)
    /* auto */ ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >);

    // Address: 0x61c770
    // Signature: RoomObjectRecord::UpdateReadWriter(XMLReadWriter&)
    /* auto */ UpdateReadWriter(XMLReadWriter&);

    // Address: 0x61b620
    // Signature: RoomObjectRecord::SetDocs(std::string)
    /* auto */ SetDocs(std::string);

    // Address: 0x622c20
    // Signature: RoomObjectRecord::WriteDocs(_IO_FILE*)
    /* auto */ WriteDocs(_IO_FILE*);

};
