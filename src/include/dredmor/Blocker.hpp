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

// Reconstructed class: Blocker
class Blocker : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Blocker::Save(_IO_FILE*) (Address: 0x4c7270)
    // Slot [ 1]: Blocker::~Blocker() (Address: 0x4c7570)
    // Slot [ 2]: Blocker::~Blocker() (Address: 0x4c7a80)
    // Slot [ 3]: Blocker::GetSerializableID() (Address: 0x4c6a40)
    // Slot [ 4]: Blocker::GetSerializableCompatibilityID() (Address: 0x4c69e0)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: GameObj::IsLockable() (Address: 0x4072f0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: GameObj::RemoteActivation() (Address: 0x407330)
    // Slot [13]: GameObj::MinimapDraw(int, int, int) (Address: 0x42e920)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: Blocker::IsBlocker() (Address: 0x4cb910)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Blocker::GetName() (Address: 0x4cba10)
    // Slot [23]: Blocker::GetDescription() (Address: 0x4cb9f0)
    // Slot [24]: Blocker::DestroyObject() (Address: 0x4c6fb0)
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
    // Slot [39]: GameObj::Tooltip() (Address: 0x41f590)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: GameObj::Clicked() (Address: 0x42e8f0)
    // Slot [44]: Blocker::Update() (Address: 0x4c6600)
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
    // Blocker::Blocker(Level*, int)  [0x4c9f50]
    Blocker(Level*, int);
    // Blocker::Blocker(Level*, int, char const*)  [0x4ca050]
    Blocker(Level*, int, char const*);
    // Blocker::Blocker(Level*, int, char const*, int, int, int)  [0x4ca180]
    Blocker(Level*, int, char const*, int, int, int);
    // Blocker::Blocker(_IO_FILE*)  [0x4c97f0]
    Blocker(_IO_FILE*);

    // Destructors
    // Blocker::~Blocker()  [0x4c7a80]
    virtual ~Blocker();
    // Blocker::~Blocker()  [0x4c7570]
    virtual ~Blocker();

    // Methods
    // Address: 0x4c6fb0
    // Signature: Blocker::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x4cb9f0
    // Signature: Blocker::GetDescription()
    /* auto */ GetDescription();

    // Address: 0x4c6a40
    // Signature: Blocker::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x4c9460
    // Signature: Blocker::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x4c69e0
    // Signature: Blocker::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x4c94c0
    // Signature: Blocker::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x4c7270
    // Signature: Blocker::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x4c9520
    // Signature: Blocker::Build()
    /* auto */ Build();

    // Address: 0x4c9f00
    // Signature: Blocker::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x4c6600
    // Signature: Blocker::Update()
    /* auto */ Update();

    // Address: 0x4cba10
    // Signature: Blocker::GetName()
    /* auto */ GetName();

    // Address: 0x4cb910
    // Signature: Blocker::IsBlocker()
    /* auto */ IsBlocker();

};
