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

// Reconstructed class: UberChest
class UberChest : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: UberChest::Save(_IO_FILE*) (Address: 0x583d40)
    // Slot [ 1]: UberChest::~UberChest() (Address: 0x583980)
    // Slot [ 2]: UberChest::~UberChest() (Address: 0x583990)
    // Slot [ 3]: UberChest::GetSerializableID() (Address: 0x583ab0)
    // Slot [ 4]: UberChest::GetSerializableCompatibilityID() (Address: 0x583a50)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: UberChest::IsLockable() (Address: 0x585c00)
    // Slot [ 8]: UberChest::IsLeverUnlockable() (Address: 0x585c20)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: UberChest::RemoteActivation() (Address: 0x5839e0)
    // Slot [13]: UberChest::MinimapDraw(int, int, int) (Address: 0x583900)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: UberChest::GetName() (Address: 0x585cd0)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: UberChest::DestroyObject() (Address: 0x585ca0)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: UberChest::PlayerTriesToMoveInto() (Address: 0x585c60)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: UberChest::Draw() (Address: 0x583a30)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: UberChest::Tooltip() (Address: 0x585c10)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: UberChest::Clicked() (Address: 0x583ed0)
    // Slot [44]: GameObj::Update() (Address: 0x42e900)
    // Slot [45]: GameObj::IncParalyzeTimer(int) (Address: 0x407450)
    // Slot [46]: GameObj::LRClick() (Address: 0x42e8d0)
    // Slot [47]: GameObj::SpellTarget() (Address: 0x407460)
    // Slot [48]: GameObj::SetRoomID(std::string) (Address: 0x42f610)
    // Slot [49]: GameObj::GetRoomID() (Address: 0x42e950)
    // Slot [50]: GameObj::MatchesRoomID(Level*, int, std::string) (Address: 0x42e970)
    // Slot [51]: GameObj::IsGlobalRoomObject() (Address: 0x407470)
    // Slot [52]: GameObj::SetEvent(std::string) (Address: 0x42f380)

    // --- Member Functions ---
    // Constructors
    // UberChest::UberChest(_IO_FILE*)  [0x5857d0]
    UberChest(_IO_FILE*);
    // UberChest::UberChest()  [0x5856e0]
    UberChest();

    // Destructors
    // UberChest::~UberChest()  [0x583990]
    virtual ~UberChest();
    // UberChest::~UberChest()  [0x583980]
    virtual ~UberChest();

    // Methods
    // Address: 0x585c00
    // Signature: UberChest::IsLockable()
    /* auto */ IsLockable();

    // Address: 0x583900
    // Signature: UberChest::MinimapDraw(int, int, int)
    /* auto */ MinimapDraw(int, int, int);

    // Address: 0x585ca0
    // Signature: UberChest::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x5839e0
    // Signature: UberChest::RemoteActivation()
    /* auto */ RemoteActivation();

    // Address: 0x583ab0
    // Signature: UberChest::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x585c20
    // Signature: UberChest::IsLeverUnlockable()
    /* auto */ IsLeverUnlockable();

    // Address: 0x585c60
    // Signature: UberChest::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x585620
    // Signature: UberChest::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x583a50
    // Signature: UberChest::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x585680
    // Signature: UberChest::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x583a30
    // Signature: UberChest::Draw()
    /* auto */ Draw();

    // Address: 0x583d40
    // Signature: UberChest::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x585a10
    // Signature: UberChest::Build()
    /* auto */ Build();

    // Address: 0x5859c0
    // Signature: UberChest::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x583ed0
    // Signature: UberChest::Clicked()
    /* auto */ Clicked();

    // Address: 0x585cd0
    // Signature: UberChest::GetName()
    /* auto */ GetName();

    // Address: 0x585c10
    // Signature: UberChest::Tooltip()
    /* auto */ Tooltip();

};
