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

// Reconstructed class: Chest
class Chest : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Chest::Save(_IO_FILE*) (Address: 0x583bd0)
    // Slot [ 1]: Chest::~Chest() (Address: 0x5839b0)
    // Slot [ 2]: Chest::~Chest() (Address: 0x5839c0)
    // Slot [ 3]: Chest::GetSerializableID() (Address: 0x583b70)
    // Slot [ 4]: Chest::GetSerializableCompatibilityID() (Address: 0x583b10)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: Chest::IsLockable() (Address: 0x585bc0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: Chest::RemoteActivation() (Address: 0x584c00)
    // Slot [13]: GameObj::MinimapDraw(int, int, int) (Address: 0x42e920)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Chest::GetName() (Address: 0x585cb0)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: Chest::DestroyObject() (Address: 0x585c90)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: Chest::PlayerTriesToMoveInto() (Address: 0x585c30)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: Chest::Draw() (Address: 0x583a40)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: Chest::ItemUsed(Item*) (Address: 0x584050)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: Chest::Tooltip() (Address: 0x585bd0)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: Chest::Clicked() (Address: 0x584c40)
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
    // Chest::Chest(Level*)  [0x5849b0]
    Chest(Level*);
    // Chest::Chest(_IO_FILE*)  [0x584820]
    Chest(_IO_FILE*);

    // Destructors
    // Chest::~Chest()  [0x5839c0]
    virtual ~Chest();
    // Chest::~Chest()  [0x5839b0]
    virtual ~Chest();

    // Methods
    // Address: 0x585bc0
    // Signature: Chest::IsLockable()
    /* auto */ IsLockable();

    // Address: 0x585c90
    // Signature: Chest::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x584c00
    // Signature: Chest::RemoteActivation()
    /* auto */ RemoteActivation();

    // Address: 0x583b70
    // Signature: Chest::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x585c30
    // Signature: Chest::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x584380
    // Signature: Chest::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x583b10
    // Signature: Chest::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x5843e0
    // Signature: Chest::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x583a40
    // Signature: Chest::Draw()
    /* auto */ Draw();

    // Address: 0x584a50
    // Signature: Chest::Open()
    /* auto */ Open();

    // Address: 0x583bd0
    // Signature: Chest::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x584440
    // Signature: Chest::Build()
    /* auto */ Build();

    // Address: 0x584960
    // Signature: Chest::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x584c40
    // Signature: Chest::Clicked()
    /* auto */ Clicked();

    // Address: 0x585cb0
    // Signature: Chest::GetName()
    /* auto */ GetName();

    // Address: 0x585bd0
    // Signature: Chest::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x584050
    // Signature: Chest::ItemUsed(Item*)
    /* auto */ ItemUsed(Item*);

};
