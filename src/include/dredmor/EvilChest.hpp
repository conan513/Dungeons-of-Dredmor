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

// Reconstructed class: EvilChest
class EvilChest : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: EvilChest::Save(_IO_FILE*) (Address: 0x587da0)
    // Slot [ 1]: EvilChest::~EvilChest() (Address: 0x587d60)
    // Slot [ 2]: EvilChest::~EvilChest() (Address: 0x587d70)
    // Slot [ 3]: EvilChest::GetSerializableID() (Address: 0x587e70)
    // Slot [ 4]: EvilChest::GetSerializableCompatibilityID() (Address: 0x587e10)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: EvilChest::IsLockable() (Address: 0x588960)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: EvilChest::RemoteActivation() (Address: 0x587d50)
    // Slot [13]: GameObj::MinimapDraw(int, int, int) (Address: 0x42e920)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: EvilChest::GetName() (Address: 0x588990)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: EvilChest::DestroyObject() (Address: 0x588980)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: GameObj::PlayerTriesToMoveInto() (Address: 0x4073d0)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: EvilChest::Draw() (Address: 0x587d90)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: EvilChest::Tooltip() (Address: 0x588970)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: EvilChest::Clicked() (Address: 0x587ed0)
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
    // EvilChest::EvilChest(_IO_FILE*)  [0x588740]
    EvilChest(_IO_FILE*);
    // EvilChest::EvilChest()  [0x5886a0]
    EvilChest();

    // Destructors
    // EvilChest::~EvilChest()  [0x587d70]
    virtual ~EvilChest();
    // EvilChest::~EvilChest()  [0x587d60]
    virtual ~EvilChest();

    // Methods
    // Address: 0x588960
    // Signature: EvilChest::IsLockable()
    /* auto */ IsLockable();

    // Address: 0x588980
    // Signature: EvilChest::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x587d50
    // Signature: EvilChest::RemoteActivation()
    /* auto */ RemoteActivation();

    // Address: 0x587e70
    // Signature: EvilChest::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x5884e0
    // Signature: EvilChest::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x587e10
    // Signature: EvilChest::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x588540
    // Signature: EvilChest::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x587d90
    // Signature: EvilChest::Draw()
    /* auto */ Draw();

    // Address: 0x587da0
    // Signature: EvilChest::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x588830
    // Signature: EvilChest::Build()
    /* auto */ Build();

    // Address: 0x5885a0
    // Signature: EvilChest::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x587ed0
    // Signature: EvilChest::Clicked()
    /* auto */ Clicked();

    // Address: 0x588990
    // Signature: EvilChest::GetName()
    /* auto */ GetName();

    // Address: 0x588970
    // Signature: EvilChest::Tooltip()
    /* auto */ Tooltip();

};
