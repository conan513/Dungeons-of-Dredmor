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

// Reconstructed class: Hittable
class Hittable : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Hittable::Save(_IO_FILE*) (Address: 0x44f830)
    // Slot [ 1]: Hittable::~Hittable() (Address: 0x452b00)
    // Slot [ 2]: Hittable::~Hittable() (Address: 0x452c40)
    // Slot [ 3]: Hittable::GetSerializableID() (Address: 0x44f630)
    // Slot [ 4]: Hittable::GetSerializableCompatibilityID() (Address: 0x44f5d0)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: Hittable::IsHittable() (Address: 0x44c350)
    // Slot [ 7]: GameObj::IsLockable() (Address: 0x4072f0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: GameObj::RemoteActivation() (Address: 0x407330)
    // Slot [13]: GameObj::MinimapDraw(int, int, int) (Address: 0x42e920)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: Hittable::CanParalyze() (Address: 0x452a40)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: GameObj::GetName() (Address: 0x430060)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: GameObj::DestroyObject() (Address: 0x4073b0)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: GameObj::PlayerTriesToMoveInto() (Address: 0x4073d0)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: Hittable::Draw() (Address: 0x44f500)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: Hittable::UpdateAnim(int) (Address: 0x44f2d0)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: GameObj::Tooltip() (Address: 0x41f590)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: GameObj::Clicked() (Address: 0x42e8f0)
    // Slot [44]: Hittable::Update() (Address: 0x451490)
    // Slot [45]: Hittable::IncParalyzeTimer(int) (Address: 0x44c360)
    // Slot [46]: GameObj::LRClick() (Address: 0x42e8d0)
    // Slot [47]: GameObj::SpellTarget() (Address: 0x407460)
    // Slot [48]: GameObj::SetRoomID(std::string) (Address: 0x42f610)
    // Slot [49]: GameObj::GetRoomID() (Address: 0x42e950)
    // Slot [50]: GameObj::MatchesRoomID(Level*, int, std::string) (Address: 0x42e970)
    // Slot [51]: GameObj::IsGlobalRoomObject() (Address: 0x407470)
    // Slot [52]: GameObj::SetEvent(std::string) (Address: 0x42f380)
    // Slot [53]: Hittable::RebuildAttributes() (Address: 0x452a30)
    // Slot [54]: Hittable::MoveBuff(Buff*, Hittable*) (Address: 0x44f330)
    // Slot [55]: Hittable::ApplyBuff(Buff*) (Address: 0x452360)
    // Slot [56]: Hittable::DeapplyBuff(Buff*) (Address: 0x4503f0)
    // Slot [57]: Hittable::UpdateBuffs() (Address: 0x44f690)
    // Slot [58]: Hittable::CountDebuffs(std::string) (Address: 0x44f7c0)
    // Slot [59]: Hittable::IncRootTimer(int) (Address: 0x44c370)
    // Slot [60]: Hittable::CanRoot() (Address: 0x44c380)

    // --- Member Functions ---
    // Constructors
    // Hittable::Hittable(_IO_FILE*)  [0x4515d0]
    Hittable(_IO_FILE*);
    // Hittable::Hittable()  [0x4509b0]
    Hittable();

    // Destructors
    // Hittable::~Hittable()  [0x452c40]
    virtual ~Hittable();
    // Hittable::~Hittable()  [0x452b00]
    virtual ~Hittable();

    // Methods
    // Address: 0x44c350
    // Signature: Hittable::IsHittable()
    /* auto */ IsHittable();

    // Address: 0x44f2d0
    // Signature: Hittable::UpdateAnim(int)
    /* auto */ UpdateAnim(int);

    // Address: 0x452a40
    // Signature: Hittable::CanParalyze()
    /* auto */ CanParalyze();

    // Address: 0x4503f0
    // Signature: Hittable::DeapplyBuff(Buff*)
    /* auto */ DeapplyBuff(Buff*);

    // Address: 0x44f690
    // Signature: Hittable::UpdateBuffs()
    /* auto */ UpdateBuffs();

    // Address: 0x44f7c0
    // Signature: Hittable::CountDebuffs(std::string)
    /* auto */ CountDebuffs(std::string);

    // Address: 0x44c370
    // Signature: Hittable::IncRootTimer(int)
    /* auto */ IncRootTimer(int);

    // Address: 0x450e20
    // Signature: Hittable::UpdateTriggers()
    /* auto */ UpdateTriggers();

    // Address: 0x4512c0
    // Signature: Hittable::HandleSpellMines()
    /* auto */ HandleSpellMines();

    // Address: 0x44c360
    // Signature: Hittable::IncParalyzeTimer(int)
    /* auto */ IncParalyzeTimer(int);

    // Address: 0x44f630
    // Signature: Hittable::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x452a30
    // Signature: Hittable::RebuildAttributes()
    /* auto */ RebuildAttributes();

    // Address: 0x451510
    // Signature: Hittable::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x44f5d0
    // Signature: Hittable::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x451570
    // Signature: Hittable::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x44f500
    // Signature: Hittable::Draw()
    /* auto */ Draw();

    // Address: 0x44f830
    // Signature: Hittable::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x452310
    // Signature: Hittable::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x451490
    // Signature: Hittable::Update()
    /* auto */ Update();

    // Address: 0x44c380
    // Signature: Hittable::CanRoot()
    /* auto */ CanRoot();

    // Address: 0x44f330
    // Signature: Hittable::MoveBuff(Buff*, Hittable*)
    /* auto */ MoveBuff(Buff*, Hittable*);

    // Address: 0x452360
    // Signature: Hittable::ApplyBuff(Buff*)
    /* auto */ ApplyBuff(Buff*);

};
