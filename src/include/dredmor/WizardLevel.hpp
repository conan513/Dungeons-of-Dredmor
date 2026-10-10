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

// Reconstructed class: WizardLevel
class WizardLevel : public Level {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: WizardLevel::Save(_IO_FILE*) (Address: 0x482960)
    // Slot [ 1]: WizardLevel::~WizardLevel() (Address: 0x488fc0)
    // Slot [ 2]: WizardLevel::~WizardLevel() (Address: 0x488fd0)
    // Slot [ 3]: WizardLevel::GetSerializableID() (Address: 0x4739f0)
    // Slot [ 4]: WizardLevel::GetSerializableCompatibilityID() (Address: 0x473990)
    // Slot [ 5]: WizardLevel::CanSpawnMonster(monDBEntry*, bool) (Address: 0x473780)
    // Slot [ 6]: Level::InitNew() (Address: 0x4736d0)
    // Slot [ 7]: Level::GenLevelContent(int, int) (Address: 0x483260)
    // Slot [ 8]: Level::GenLevelContentRoomTest(char const*, int, int) (Address: 0x4387c0)
    // Slot [ 9]: Level::GenLevelContentTutorial(char const*, int, int) (Address: 0x438f80)
    // Slot [10]: Level::GenLevelContentMinibranch(int, int, int) (Address: 0x437740)
    // Slot [11]: WizardLevel::CanAscendDescend() (Address: 0x4874f0)
    // Slot [12]: WizardLevel::AscendDescendFailureMessage() (Address: 0x487520)
    // Slot [13]: WizardLevel::NewMonster(monDBEntry*) (Address: 0x473b70)
    // Slot [14]: WizardLevel::GenLevelContentMinibranch(int, int, int, int) (Address: 0x436180)

    // --- Member Functions ---
    // Constructors
    // WizardLevel::WizardLevel(int, int)  [0x483fa0]
    WizardLevel(int, int);
    // WizardLevel::WizardLevel(_IO_FILE*)  [0x486d30]
    WizardLevel(_IO_FILE*);
    // WizardLevel::WizardLevel()  [0x482cc0]
    WizardLevel();

    // Destructors
    // WizardLevel::~WizardLevel()  [0x488fd0]
    virtual ~WizardLevel();
    // WizardLevel::~WizardLevel()  [0x488fc0]
    virtual ~WizardLevel();

    // Methods
    // Address: 0x473b70
    // Signature: WizardLevel::NewMonster(monDBEntry*)
    /* auto */ NewMonster(monDBEntry*);

    // Address: 0x473780
    // Signature: WizardLevel::CanSpawnMonster(monDBEntry*, bool)
    /* auto */ CanSpawnMonster(monDBEntry*, bool);

    // Address: 0x4874f0
    // Signature: WizardLevel::CanAscendDescend()
    /* auto */ CanAscendDescend();

    // Address: 0x4739f0
    // Signature: WizardLevel::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x482d00
    // Signature: WizardLevel::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x436180
    // Signature: WizardLevel::GenLevelContentMinibranch(int, int, int, int)
    /* auto */ GenLevelContentMinibranch(int, int, int, int);

    // Address: 0x487520
    // Signature: WizardLevel::AscendDescendFailureMessage()
    /* auto */ AscendDescendFailureMessage();

    // Address: 0x473990
    // Signature: WizardLevel::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x482d60
    // Signature: WizardLevel::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x482960
    // Signature: WizardLevel::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x486df0
    // Signature: WizardLevel::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

};
