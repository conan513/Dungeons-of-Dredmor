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

// Reconstructed class: Engraving
class Engraving : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Engraving::Save(_IO_FILE*) (Address: 0x4c70b0)
    // Slot [ 1]: Engraving::~Engraving() (Address: 0x4cbc80)
    // Slot [ 2]: Engraving::~Engraving() (Address: 0x4cc230)
    // Slot [ 3]: Engraving::GetSerializableID() (Address: 0x4c68c0)
    // Slot [ 4]: Engraving::GetSerializableCompatibilityID() (Address: 0x4c6860)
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
    // Slot [22]: Engraving::GetName() (Address: 0x4cba50)
    // Slot [23]: Engraving::GetDescription() (Address: 0x4cba30)
    // Slot [24]: Engraving::DestroyObject() (Address: 0x4cb940)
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
    // Slot [44]: Engraving::Update() (Address: 0x4c6580)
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
    // Engraving::Engraving(Level*, int, char const*)  [0x4cab10]
    Engraving(Level*, int, char const*);
    // Engraving::Engraving(Level*, int, char const*, int, int, int)  [0x4ca940]
    Engraving(Level*, int, char const*, int, int, int);
    // Engraving::Engraving(_IO_FILE*)  [0x4cac80]
    Engraving(_IO_FILE*);

    // Destructors
    // Engraving::~Engraving()  [0x4cc230]
    virtual ~Engraving();
    // Engraving::~Engraving()  [0x4cbc80]
    virtual ~Engraving();

    // Methods
    // Address: 0x4cb940
    // Signature: Engraving::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x4cba30
    // Signature: Engraving::GetDescription()
    /* auto */ GetDescription();

    // Address: 0x4c68c0
    // Signature: Engraving::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x4ca880
    // Signature: Engraving::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x4c6860
    // Signature: Engraving::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x4ca8e0
    // Signature: Engraving::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x4c70b0
    // Signature: Engraving::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x4cb100
    // Signature: Engraving::Build()
    /* auto */ Build();

    // Address: 0x4cb0b0
    // Signature: Engraving::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x4c6580
    // Signature: Engraving::Update()
    /* auto */ Update();

    // Address: 0x4cba50
    // Signature: Engraving::GetName()
    /* auto */ GetName();

};
