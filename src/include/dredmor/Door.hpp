#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "GameObj.hpp"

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

// Reconstructed class: Door
class Door : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Door::Save(_IO_FILE*) (Address: 0x53b510)
    // Slot [ 1]: Door::~Door() (Address: 0x53d900)
    // Slot [ 2]: Door::~Door() (Address: 0x53d910)
    // Slot [ 3]: Door::GetSerializableID() (Address: 0x53b870)
    // Slot [ 4]: Door::GetSerializableCompatibilityID() (Address: 0x53b810)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: Door::IsLockable() (Address: 0x53d890)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: Door::DoClicksLast() (Address: 0x53d850)
    // Slot [12]: Door::RemoteActivation() (Address: 0x53c750)
    // Slot [13]: GameObj::MinimapDraw(int, int, int) (Address: 0x42e920)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Door::GetName() (Address: 0x53d8e0)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: Door::DestroyObject() (Address: 0x53d8a0)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: Door::PlayerTriesToMoveInto() (Address: 0x53b530)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: GameObj::Draw() (Address: 0x42eca0)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: Door::ItemUsed(Item*) (Address: 0x53b520)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: Door::Tooltip() (Address: 0x53b5f0)
    // Slot [40]: Door::Highlight() (Address: 0x53b7b0)
    // Slot [41]: Door::CanPush() (Address: 0x53d880)
    // Slot [42]: Door::CanLRTarget() (Address: 0x53d860)
    // Slot [43]: Door::Clicked() (Address: 0x53c790)
    // Slot [44]: GameObj::Update() (Address: 0x42e900)
    // Slot [45]: GameObj::IncParalyzeTimer(int) (Address: 0x407450)
    // Slot [46]: Door::LRClick() (Address: 0x53b550)
    // Slot [47]: GameObj::SpellTarget() (Address: 0x407460)
    // Slot [48]: GameObj::SetRoomID(std::string) (Address: 0x42f610)
    // Slot [49]: GameObj::GetRoomID() (Address: 0x42e950)
    // Slot [50]: GameObj::MatchesRoomID(Level*, int, std::string) (Address: 0x42e970)
    // Slot [51]: GameObj::IsGlobalRoomObject() (Address: 0x407470)
    // Slot [52]: GameObj::SetEvent(std::string) (Address: 0x42f380)

    // --- Member Functions ---
    // Constructors
    // Door::Door(int, int, int)  [0x53beb0]
    Door(int, int, int);
    // Door::Door(_IO_FILE*)  [0x53b9f0]
    Door(_IO_FILE*);

    // Destructors
    // Door::~Door()  [0x53d910]
    virtual ~Door();
    // Door::~Door()  [0x53d900]
    virtual ~Door();

    // Methods
    // Address: 0x53d890
    // Signature: Door::IsLockable()
    /* auto */ IsLockable();

    // Address: 0x53bfb0
    // Signature: Door::ToggleDoor()
    /* auto */ ToggleDoor();

    // Address: 0x53d860
    // Signature: Door::CanLRTarget()
    /* auto */ CanLRTarget();

    // Address: 0x53d850
    // Signature: Door::DoClicksLast()
    /* auto */ DoClicksLast();

    // Address: 0x53d8a0
    // Signature: Door::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x53c750
    // Signature: Door::RemoteActivation()
    /* auto */ RemoteActivation();

    // Address: 0x53b870
    // Signature: Door::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x53b530
    // Signature: Door::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x53b8d0
    // Signature: Door::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x53b810
    // Signature: Door::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x53b930
    // Signature: Door::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x53d6d0
    // Signature: Door::Open()
    /* auto */ Open();

    // Address: 0x53b510
    // Signature: Door::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x53ba10
    // Signature: Door::Build()
    /* auto */ Build();

    // Address: 0x53d740
    // Signature: Door::Close()
    /* auto */ Close();

    // Address: 0x53b990
    // Signature: Door::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x53d880
    // Signature: Door::CanPush()
    /* auto */ CanPush();

    // Address: 0x53c790
    // Signature: Door::Clicked()
    /* auto */ Clicked();

    // Address: 0x53d8e0
    // Signature: Door::GetName()
    /* auto */ GetName();

    // Address: 0x53b550
    // Signature: Door::LRClick()
    /* auto */ LRClick();

    // Address: 0x53b5f0
    // Signature: Door::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x53b520
    // Signature: Door::ItemUsed(Item*)
    /* auto */ ItemUsed(Item*);

    // Address: 0x53b7b0
    // Signature: Door::Highlight()
    /* auto */ Highlight();

};
