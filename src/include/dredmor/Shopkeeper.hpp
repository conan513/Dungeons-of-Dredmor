#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "Monster.hpp"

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

// Reconstructed class: Shopkeeper
class Shopkeeper : public Monster {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Shopkeeper::Save(_IO_FILE*) (Address: 0x449180)
    // Slot [ 1]: Shopkeeper::~Shopkeeper() (Address: 0x449300)
    // Slot [ 2]: Shopkeeper::~Shopkeeper() (Address: 0x4499c0)
    // Slot [ 3]: Shopkeeper::GetSerializableID() (Address: 0x449120)
    // Slot [ 4]: Shopkeeper::GetSerializableCompatibilityID() (Address: 0x4490c0)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: Hittable::IsHittable() (Address: 0x44c350)
    // Slot [ 7]: GameObj::IsLockable() (Address: 0x4072f0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: GameObj::RemoteActivation() (Address: 0x407330)
    // Slot [13]: Monster::MinimapDraw(int, int, int) (Address: 0x5111a0)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: Monster::CanParalyze() (Address: 0x511180)
    // Slot [16]: Monster::CanTarget() (Address: 0x44c390)
    // Slot [17]: Monster::IsMonster() (Address: 0x44c3a0)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Monster::GetName() (Address: 0x44c410)
    // Slot [23]: Monster::GetDescription() (Address: 0x513690)
    // Slot [24]: GameObj::DestroyObject() (Address: 0x4073b0)
    // Slot [25]: Monster::PostGameTick() (Address: 0x5110b0)
    // Slot [26]: Monster::PlayerTriesToMoveInto() (Address: 0x511140)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: Shopkeeper::Draw() (Address: 0x4493a0)
    // Slot [30]: Monster::Overlay() (Address: 0x511260)
    // Slot [31]: Shopkeeper::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x449a60)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: Monster::UpdateAnim(int) (Address: 0x5114f0)
    // Slot [36]: Shopkeeper::ItemUsed(Item*) (Address: 0x448c60)
    // Slot [37]: Monster::CanUseItemOn(Item*) (Address: 0x511150)
    // Slot [38]: Shopkeeper::TeleportTo(int, int, Level*, int) (Address: 0x44be70)
    // Slot [39]: Shopkeeper::Tooltip() (Address: 0x44c3f0)
    // Slot [40]: Monster::Highlight() (Address: 0x5114e0)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: Monster::CanLRTarget() (Address: 0x511100)
    // Slot [43]: Shopkeeper::Clicked() (Address: 0x44bd80)
    // Slot [44]: Shopkeeper::Update() (Address: 0x449b60)
    // Slot [45]: Hittable::IncParalyzeTimer(int) (Address: 0x44c360)
    // Slot [46]: Monster::LRClick() (Address: 0x511110)
    // Slot [47]: Monster::SpellTarget() (Address: 0x44c3b0)
    // Slot [48]: GameObj::SetRoomID(std::string) (Address: 0x42f610)
    // Slot [49]: GameObj::GetRoomID() (Address: 0x42e950)
    // Slot [50]: GameObj::MatchesRoomID(Level*, int, std::string) (Address: 0x42e970)
    // Slot [51]: GameObj::IsGlobalRoomObject() (Address: 0x407470)
    // Slot [52]: GameObj::SetEvent(std::string) (Address: 0x42f380)
    // Slot [53]: Monster::RebuildAttributes() (Address: 0x511590)
    // Slot [54]: Hittable::MoveBuff(Buff*, Hittable*) (Address: 0x44f330)
    // Slot [55]: Hittable::ApplyBuff(Buff*) (Address: 0x452360)
    // Slot [56]: Hittable::DeapplyBuff(Buff*) (Address: 0x4503f0)
    // Slot [57]: Hittable::UpdateBuffs() (Address: 0x44f690)
    // Slot [58]: Hittable::CountDebuffs(std::string) (Address: 0x44f7c0)
    // Slot [59]: Hittable::IncRootTimer(int) (Address: 0x44c370)
    // Slot [60]: Hittable::CanRoot() (Address: 0x44c380)
    // Slot [61]: Shopkeeper::IsValidTargetMonster() (Address: 0x44c3e0)
    // Slot [62]: Monster::SpawnedByDirector() (Address: 0x5178b0)
    // Slot [63]: Monster::CanTargetPlayer() (Address: 0x511f50)
    // Slot [64]: Monster::AttackTarget(Hittable*) (Address: 0x512dd0)
    // Slot [65]: Monster::BeamAttackPlayer() (Address: 0x511fd0)
    // Slot [66]: Monster::TameUpdate() (Address: 0x513120)
    // Slot [67]: Monster::CastSpell() (Address: 0x516310)
    // Slot [68]: Monster::Steal() (Address: 0x51dd00)
    // Slot [69]: Shopkeeper::RebuildSprites() (Address: 0x449cb0)
    // Slot [70]: Monster::Alert(int) (Address: 0x511de0)

    // --- Member Functions ---
    // Constructors
    // Shopkeeper::Shopkeeper(_IO_FILE*)  [0x44bf20]
    Shopkeeper(_IO_FILE*);
    // Shopkeeper::Shopkeeper()  [0x44bdc0]
    Shopkeeper();

    // Destructors
    // Shopkeeper::~Shopkeeper()  [0x4499c0]
    virtual ~Shopkeeper();
    // Shopkeeper::~Shopkeeper()  [0x449300]
    virtual ~Shopkeeper();

    // Methods
    // Address: 0x449a60
    // Signature: Shopkeeper::TakeDamage(Hittable*, int, std::string, int, bool)
    /* auto */ TakeDamage(Hittable*, int, std::string, int, bool);

    // Address: 0x44be70
    // Signature: Shopkeeper::TeleportTo(int, int, Level*, int)
    /* auto */ TeleportTo(int, int, Level*, int);

    // Address: 0x449cb0
    // Signature: Shopkeeper::RebuildSprites()
    /* auto */ RebuildSprites();

    // Address: 0x449120
    // Signature: Shopkeeper::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x44c3e0
    // Signature: Shopkeeper::IsValidTargetMonster()
    /* auto */ IsValidTargetMonster();

    // Address: 0x44b000
    // Signature: Shopkeeper::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x4490c0
    // Signature: Shopkeeper::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x44b060
    // Signature: Shopkeeper::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x4493a0
    // Signature: Shopkeeper::Draw()
    /* auto */ Draw();

    // Address: 0x449180
    // Signature: Shopkeeper::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x44be40
    // Signature: Shopkeeper::Build()
    /* auto */ Build();

    // Address: 0x44c1d0
    // Signature: Shopkeeper::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x449b60
    // Signature: Shopkeeper::Update()
    /* auto */ Update();

    // Address: 0x44bd80
    // Signature: Shopkeeper::Clicked()
    /* auto */ Clicked();

    // Address: 0x44c3f0
    // Signature: Shopkeeper::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x448c60
    // Signature: Shopkeeper::ItemUsed(Item*)
    /* auto */ ItemUsed(Item*);

};
