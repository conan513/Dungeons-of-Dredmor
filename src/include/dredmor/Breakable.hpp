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

// Reconstructed class: Breakable
class Breakable : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Breakable::Save(_IO_FILE*) (Address: 0x4c6db0)
    // Slot [ 1]: Breakable::~Breakable() (Address: 0x4c7770)
    // Slot [ 2]: Breakable::~Breakable() (Address: 0x4c7c90)
    // Slot [ 3]: Breakable::GetSerializableID() (Address: 0x4c6bc0)
    // Slot [ 4]: Breakable::GetSerializableCompatibilityID() (Address: 0x4c6b60)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: GameObj::IsLockable() (Address: 0x4072f0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: Breakable::RemoteActivation() (Address: 0x4cb8d0)
    // Slot [13]: GameObj::MinimapDraw(int, int, int) (Address: 0x42e920)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Breakable::GetName() (Address: 0x4cb960)
    // Slot [23]: Breakable::GetDescription() (Address: 0x4c6630)
    // Slot [24]: Breakable::DestroyObject() (Address: 0x4cb920)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: Breakable::PlayerTriesToMoveInto() (Address: 0x4c8040)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: Breakable::Draw() (Address: 0x4c65c0)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: Breakable::HitWithWeapon() (Address: 0x4c6540)
    // Slot [34]: Breakable::HitWithSpell() (Address: 0x4c6550)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: Breakable::Tooltip() (Address: 0x4c64b0)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: Breakable::Clicked() (Address: 0x4c7fa0)
    // Slot [44]: GameObj::Update() (Address: 0x42e900)
    // Slot [45]: GameObj::IncParalyzeTimer(int) (Address: 0x407450)
    // Slot [46]: GameObj::LRClick() (Address: 0x42e8d0)
    // Slot [47]: GameObj::SpellTarget() (Address: 0x407460)
    // Slot [48]: GameObj::SetRoomID(std::string) (Address: 0x42f610)
    // Slot [49]: GameObj::GetRoomID() (Address: 0x42e950)
    // Slot [50]: GameObj::MatchesRoomID(Level*, int, std::string) (Address: 0x42e970)
    // Slot [51]: GameObj::IsGlobalRoomObject() (Address: 0x407470)
    // Slot [52]: GameObj::SetEvent(std::string) (Address: 0x42f380)
    // Slot [53]: Breakable::IsBroken() (Address: 0x4c64f0)
    // Slot [54]: Breakable::AttackSomehow() (Address: 0x4c8460)
    // Slot [55]: Breakable::IntactSprite() (Address: 0x4c6510)
    // Slot [56]: Breakable::BreakSprite() (Address: 0x4c6520)
    // Slot [57]: Breakable::BrokenSprite() (Address: 0x4c6530)
    // Slot [58]: Breakable::BreakSFX() (Address: 0x4c66c0)

    // --- Member Functions ---
    // Constructors
    // Breakable::Breakable(Level*, SpriteRecord, SpriteRecord, SpriteRecord, int, int)  [0x4c8d20]
    Breakable(Level*, SpriteRecord, SpriteRecord, SpriteRecord, int, int);
    // Breakable::Breakable(Level*, int, int, int)  [0x4c8f70]
    Breakable(Level*, int, int, int);
    // Breakable::Breakable(_IO_FILE*)  [0x4c89a0]
    Breakable(_IO_FILE*);

    // Destructors
    // Breakable::~Breakable()  [0x4c7c90]
    virtual ~Breakable();
    // Breakable::~Breakable()  [0x4c7770]
    virtual ~Breakable();

    // Methods
    // Address: 0x4c6520
    // Signature: Breakable::BreakSprite()
    /* auto */ BreakSprite();

    // Address: 0x4c6530
    // Signature: Breakable::BrokenSprite()
    /* auto */ BrokenSprite();

    // Address: 0x4c6550
    // Signature: Breakable::HitWithSpell()
    /* auto */ HitWithSpell();

    // Address: 0x4c6510
    // Signature: Breakable::IntactSprite()
    /* auto */ IntactSprite();

    // Address: 0x4c8460
    // Signature: Breakable::AttackSomehow()
    /* auto */ AttackSomehow();

    // Address: 0x4cb920
    // Signature: Breakable::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x4c6540
    // Signature: Breakable::HitWithWeapon()
    /* auto */ HitWithWeapon();

    // Address: 0x4c6630
    // Signature: Breakable::GetDescription()
    /* auto */ GetDescription();

    // Address: 0x4cb8d0
    // Signature: Breakable::RemoteActivation()
    /* auto */ RemoteActivation();

    // Address: 0x4c6bc0
    // Signature: Breakable::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x4c8040
    // Signature: Breakable::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x4c86c0
    // Signature: Breakable::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x4c6b60
    // Signature: Breakable::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x4c8720
    // Signature: Breakable::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x4c65c0
    // Signature: Breakable::Draw()
    /* auto */ Draw();

    // Address: 0x4c6db0
    // Signature: Breakable::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x4c8780
    // Signature: Breakable::Build()
    /* auto */ Build();

    // Address: 0x4c8cd0
    // Signature: Breakable::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x4c7fa0
    // Signature: Breakable::Clicked()
    /* auto */ Clicked();

    // Address: 0x4cb960
    // Signature: Breakable::GetName()
    /* auto */ GetName();

    // Address: 0x4c64b0
    // Signature: Breakable::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x4c66c0
    // Signature: Breakable::BreakSFX()
    /* auto */ BreakSFX();

    // Address: 0x4c64f0
    // Signature: Breakable::IsBroken()
    /* auto */ IsBroken();

};
