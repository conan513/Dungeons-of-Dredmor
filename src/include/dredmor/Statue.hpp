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

// Reconstructed class: Statue
class Statue : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Statue::Save(_IO_FILE*) (Address: 0x4ed2e0)
    // Slot [ 1]: Statue::~Statue() (Address: 0x4f1a20)
    // Slot [ 2]: Statue::~Statue() (Address: 0x4f1a30)
    // Slot [ 3]: Statue::GetSerializableID() (Address: 0x4ed3b0)
    // Slot [ 4]: Statue::GetSerializableCompatibilityID() (Address: 0x4ed350)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: GameObj::IsLockable() (Address: 0x4072f0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: GameObj::RemoteActivation() (Address: 0x407330)
    // Slot [13]: Statue::MinimapDraw(int, int, int) (Address: 0x4ed260)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Statue::GetName() (Address: 0x4f1a00)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: GameObj::DestroyObject() (Address: 0x4073b0)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: GameObj::PlayerTriesToMoveInto() (Address: 0x4073d0)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: GameObj::Draw() (Address: 0x42eca0)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: Statue::Tooltip() (Address: 0x4f19d0)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: Statue::CanPush() (Address: 0x4f19f0)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: Statue::Clicked() (Address: 0x4ee4c0)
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
    // Statue::Statue(_IO_FILE*)  [0x4ed810]
    Statue(_IO_FILE*);
    // Statue::Statue()  [0x4ed770]
    Statue();

    // Destructors
    // Statue::~Statue()  [0x4f1a30]
    virtual ~Statue();
    // Statue::~Statue()  [0x4f1a20]
    virtual ~Statue();

    // Methods
    // Address: 0x4ed260
    // Signature: Statue::MinimapDraw(int, int, int)
    /* auto */ MinimapDraw(int, int, int);

    // Address: 0x4ed3b0
    // Signature: Statue::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x4ed5e0
    // Signature: Statue::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x4ed350
    // Signature: Statue::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x4ed640
    // Signature: Statue::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x4ed2e0
    // Signature: Statue::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x4ed8c0
    // Signature: Statue::Build()
    /* auto */ Build();

    // Address: 0x4ed6a0
    // Signature: Statue::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x4f19f0
    // Signature: Statue::CanPush()
    /* auto */ CanPush();

    // Address: 0x4ee4c0
    // Signature: Statue::Clicked()
    /* auto */ Clicked();

    // Address: 0x4f1a00
    // Signature: Statue::GetName()
    /* auto */ GetName();

    // Address: 0x4f19d0
    // Signature: Statue::Tooltip()
    /* auto */ Tooltip();

};
