#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "Level.hpp"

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

// Reconstructed class: MagicBox
class MagicBox : public Level {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: MagicBox::Save(_IO_FILE*) (Address: 0x62fa40)
    // Slot [ 1]: MagicBox::~MagicBox() (Address: 0x635e20)
    // Slot [ 2]: MagicBox::~MagicBox() (Address: 0x635e30)
    // Slot [ 3]: MagicBox::GetSerializableID() (Address: 0x62f640)
    // Slot [ 4]: MagicBox::GetSerializableCompatibilityID() (Address: 0x62f5e0)
    // Slot [ 5]: Level::CanSpawnMonster(monDBEntry*, bool) (Address: 0x473ca0)
    // Slot [ 6]: MagicBox::InitNew() (Address: 0x62f150)
    // Slot [ 7]: MagicBox::GenLevelContent(int, int) (Address: 0x43c800)
    // Slot [ 8]: Level::GenLevelContentRoomTest(char const*, int, int) (Address: 0x4387c0)
    // Slot [ 9]: Level::GenLevelContentTutorial(char const*, int, int) (Address: 0x438f80)
    // Slot [10]: Level::GenLevelContentMinibranch(int, int, int) (Address: 0x437740)
    // Slot [11]: MagicBox::CanAscendDescend() (Address: 0x635c90)
    // Slot [12]: MagicBox::AscendDescendFailureMessage() (Address: 0x635d40)
    // Slot [13]: Level::NewMonster(monDBEntry*) (Address: 0x4737a0)

    // --- Member Functions ---
    // Constructors
    // MagicBox::MagicBox(_IO_FILE*)  [0x633c50]
    MagicBox(_IO_FILE*);
    // MagicBox::MagicBox()  [0x633e60]
    MagicBox();

    // Destructors
    // MagicBox::~MagicBox()  [0x635e30]
    virtual ~MagicBox();
    // MagicBox::~MagicBox()  [0x635e20]
    virtual ~MagicBox();

    // Methods
    // Address: 0x630d30
    // Signature: MagicBox::NextBranch()
    /* auto */ NextBranch();

    // Address: 0x43c320
    // Signature: MagicBox::buildContent()
    /* auto */ buildContent();

    // Address: 0x43c800
    // Signature: MagicBox::GenLevelContent(int, int)
    /* auto */ GenLevelContent(int, int);

    // Address: 0x635c90
    // Signature: MagicBox::CanAscendDescend()
    /* auto */ CanAscendDescend();

    // Address: 0x62f640
    // Signature: MagicBox::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x630a20
    // Signature: MagicBox::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x635d40
    // Signature: MagicBox::AscendDescendFailureMessage()
    /* auto */ AscendDescendFailureMessage();

    // Address: 0x62f5e0
    // Signature: MagicBox::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x630a80
    // Signature: MagicBox::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x62fa40
    // Signature: MagicBox::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x630ae0
    // Signature: MagicBox::Leave()
    /* auto */ Leave();

    // Address: 0x633a40
    // Signature: MagicBox::Visit()
    /* auto */ Visit();

    // Address: 0x633e10
    // Signature: MagicBox::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x435fa0
    // Signature: MagicBox::addRoom(char const*, int, int, int)
    /* auto */ addRoom(char const*, int, int, int);

    // Address: 0x43c170
    // Signature: MagicBox::addRoom(char const*, int, int, int) [clone .clone.454]
    /* auto */ addRoom(char const*, int, int, int);

    // Address: 0x62f150
    // Signature: MagicBox::InitNew()
    /* auto */ InitNew();

    // Address: 0x630cc0
    // Signature: MagicBox::SetBranch(int)
    /* auto */ SetBranch(int);

};
