#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "Activatable.hpp"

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

// Reconstructed class: Lever
class Lever : public Activatable {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Lever::Save(_IO_FILE*) (Address: 0x48eb90)
    // Slot [ 1]: Lever::~Lever() (Address: 0x48f860)
    // Slot [ 2]: Lever::~Lever() (Address: 0x48f870)
    // Slot [ 3]: Lever::GetSerializableID() (Address: 0x48eb30)
    // Slot [ 4]: Lever::GetSerializableCompatibilityID() (Address: 0x48ead0)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: GameObj::IsLockable() (Address: 0x4072f0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: Lever::DoClicksLast() (Address: 0x48f800)
    // Slot [12]: Lever::RemoteActivation() (Address: 0x48fa70)
    // Slot [13]: GameObj::MinimapDraw(int, int, int) (Address: 0x42e920)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: Lever::IsLever() (Address: 0x48f820)
    // Slot [20]: Activatable::IsActivatable() (Address: 0x48f7c0)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Lever::GetName() (Address: 0x48f840)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: Lever::DestroyObject() (Address: 0x48f830)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: Lever::PlayerTriesToMoveInto() (Address: 0x48f810)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: Lever::Draw() (Address: 0x48eab0)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: Lever::Tooltip() (Address: 0x48f7f0)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: Lever::Clicked() (Address: 0x48f6f0)
    // Slot [44]: Activatable::Update() (Address: 0x62b460)
    // Slot [45]: GameObj::IncParalyzeTimer(int) (Address: 0x407450)
    // Slot [46]: GameObj::LRClick() (Address: 0x42e8d0)
    // Slot [47]: GameObj::SpellTarget() (Address: 0x407460)
    // Slot [48]: GameObj::SetRoomID(std::string) (Address: 0x42f610)
    // Slot [49]: GameObj::GetRoomID() (Address: 0x42e950)
    // Slot [50]: GameObj::MatchesRoomID(Level*, int, std::string) (Address: 0x42e970)
    // Slot [51]: GameObj::IsGlobalRoomObject() (Address: 0x407470)
    // Slot [52]: GameObj::SetEvent(std::string) (Address: 0x42f380)
    // Slot [53]: Activatable::IsActivated() (Address: 0x48f7d0)
    // Slot [54]: Activatable::Activate(bool) (Address: 0x48f7e0)
    // Slot [55]: Activatable::ActivatedChangedThisTick() (Address: 0x62b450)

    // --- Member Functions ---
    // Constructors
    // Lever::Lever(_IO_FILE*)  [0x48ef30]
    Lever(_IO_FILE*);
    // Lever::Lever()  [0x48ee80]
    Lever();

    // Destructors
    // Lever::~Lever()  [0x48f870]
    virtual ~Lever();
    // Lever::~Lever()  [0x48f860]
    virtual ~Lever();

    // Methods
    // Address: 0x48f800
    // Signature: Lever::DoClicksLast()
    /* auto */ DoClicksLast();

    // Address: 0x48f830
    // Signature: Lever::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x48fa70
    // Signature: Lever::RemoteActivation()
    /* auto */ RemoteActivation();

    // Address: 0x48eb30
    // Signature: Lever::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x48f810
    // Signature: Lever::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x48ec90
    // Signature: Lever::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x48ead0
    // Signature: Lever::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x48ecf0
    // Signature: Lever::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x48eab0
    // Signature: Lever::Draw()
    /* auto */ Draw();

    // Address: 0x48eb90
    // Signature: Lever::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x48f040
    // Signature: Lever::Build()
    /* auto */ Build();

    // Address: 0x48ed50
    // Signature: Lever::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x48f6f0
    // Signature: Lever::Clicked()
    /* auto */ Clicked();

    // Address: 0x48f840
    // Signature: Lever::GetName()
    /* auto */ GetName();

    // Address: 0x48f820
    // Signature: Lever::IsLever()
    /* auto */ IsLever();

    // Address: 0x48f7f0
    // Signature: Lever::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x48f090
    // Signature: Lever::FlipLever()
    /* auto */ FlipLever();

};
