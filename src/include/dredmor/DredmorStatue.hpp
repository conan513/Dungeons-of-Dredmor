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

// Reconstructed class: DredmorStatue
class DredmorStatue : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: DredmorStatue::Save(_IO_FILE*) (Address: 0x4c6d40)
    // Slot [ 1]: DredmorStatue::~DredmorStatue() (Address: 0x4c66e0)
    // Slot [ 2]: DredmorStatue::~DredmorStatue() (Address: 0x4c66f0)
    // Slot [ 3]: DredmorStatue::GetSerializableID() (Address: 0x4c6b00)
    // Slot [ 4]: DredmorStatue::GetSerializableCompatibilityID() (Address: 0x4c6aa0)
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
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: DredmorStatue::GetName() (Address: 0x4cb990)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: GameObj::DestroyObject() (Address: 0x4073b0)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: DredmorStatue::PlayerTriesToMoveInto() (Address: 0x4cc3d0)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: DredmorStatue::Draw() (Address: 0x4c65b0)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: DredmorStatue::HitWithWeapon() (Address: 0x4c6560)
    // Slot [34]: DredmorStatue::HitWithSpell() (Address: 0x4c81b0)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: DredmorStatue::Tooltip() (Address: 0x4cb8f0)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: DredmorStatue::Clicked() (Address: 0x4c80e0)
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
    // DredmorStatue::DredmorStatue(_IO_FILE*)  [0x4c9340]
    DredmorStatue(_IO_FILE*);
    // DredmorStatue::DredmorStatue()  [0x4c9290]
    DredmorStatue();

    // Destructors
    // DredmorStatue::~DredmorStatue()  [0x4c66f0]
    virtual ~DredmorStatue();
    // DredmorStatue::~DredmorStatue()  [0x4c66e0]
    virtual ~DredmorStatue();

    // Methods
    // Address: 0x4c81b0
    // Signature: DredmorStatue::HitWithSpell()
    /* auto */ HitWithSpell();

    // Address: 0x4c6560
    // Signature: DredmorStatue::HitWithWeapon()
    /* auto */ HitWithWeapon();

    // Address: 0x4c6b00
    // Signature: DredmorStatue::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x4cc3d0
    // Signature: DredmorStatue::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x4c90f0
    // Signature: DredmorStatue::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x4c6aa0
    // Signature: DredmorStatue::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x4c9150
    // Signature: DredmorStatue::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x4c65b0
    // Signature: DredmorStatue::Draw()
    /* auto */ Draw();

    // Address: 0x4c6d40
    // Signature: DredmorStatue::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x4c9410
    // Signature: DredmorStatue::Build()
    /* auto */ Build();

    // Address: 0x4c91b0
    // Signature: DredmorStatue::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x4c80e0
    // Signature: DredmorStatue::Clicked()
    /* auto */ Clicked();

    // Address: 0x4cb990
    // Signature: DredmorStatue::GetName()
    /* auto */ GetName();

    // Address: 0x4cb8f0
    // Signature: DredmorStatue::Tooltip()
    /* auto */ Tooltip();

};
