#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "Hittable.hpp"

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

// Reconstructed class: Monster
class Monster : public Hittable {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Monster::Save(_IO_FILE*) (Address: 0x5121d0)
    // Slot [ 1]: Monster::~Monster() (Address: 0x51e890)
    // Slot [ 2]: Monster::~Monster() (Address: 0x51f0a0)
    // Slot [ 3]: Monster::GetSerializableID() (Address: 0x512110)
    // Slot [ 4]: Monster::GetSerializableCompatibilityID() (Address: 0x512170)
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
    // Slot [29]: Monster::Draw() (Address: 0x519e20)
    // Slot [30]: Monster::Overlay() (Address: 0x511260)
    // Slot [31]: Monster::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x51b110)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: Monster::UpdateAnim(int) (Address: 0x5114f0)
    // Slot [36]: Monster::ItemUsed(Item*) (Address: 0x511d70)
    // Slot [37]: Monster::CanUseItemOn(Item*) (Address: 0x511150)
    // Slot [38]: Monster::TeleportTo(int, int, Level*, int) (Address: 0x51e470)
    // Slot [39]: Monster::Tooltip() (Address: 0x511120)
    // Slot [40]: Monster::Highlight() (Address: 0x5114e0)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: Monster::CanLRTarget() (Address: 0x511100)
    // Slot [43]: Monster::Clicked() (Address: 0x513990)
    // Slot [44]: Monster::Update() (Address: 0x5181e0)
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
    // Slot [61]: Monster::IsValidTargetMonster() (Address: 0x51f7d0)
    // Slot [62]: Monster::SpawnedByDirector() (Address: 0x5178b0)
    // Slot [63]: Monster::CanTargetPlayer() (Address: 0x511f50)
    // Slot [64]: Monster::AttackTarget(Hittable*) (Address: 0x512dd0)
    // Slot [65]: Monster::BeamAttackPlayer() (Address: 0x511fd0)
    // Slot [66]: Monster::TameUpdate() (Address: 0x513120)
    // Slot [67]: Monster::CastSpell() (Address: 0x516310)
    // Slot [68]: Monster::Steal() (Address: 0x51dd00)
    // Slot [69]: Monster::RebuildSprites() (Address: 0x514e20)
    // Slot [70]: Monster::Alert(int) (Address: 0x511de0)

    // --- Member Functions ---
    // Constructors
    // Monster::Monster(monDBEntry*)  [0x51c460]
    Monster(monDBEntry*);
    // Monster::Monster(_IO_FILE*)  [0x51cb40]
    Monster(_IO_FILE*);

    // Destructors
    // Monster::~Monster()  [0x51f0a0]
    virtual ~Monster();
    // Monster::~Monster()  [0x51e890]
    virtual ~Monster();

    // Methods
    // Address: 0x51b110
    // Signature: Monster::TakeDamage(Hittable*, int, std::string, int, bool)
    /* auto */ TakeDamage(Hittable*, int, std::string, int, bool);

    // Address: 0x513120
    // Signature: Monster::TameUpdate()
    /* auto */ TameUpdate();

    // Address: 0x51e470
    // Signature: Monster::TeleportTo(int, int, Level*, int)
    /* auto */ TeleportTo(int, int, Level*, int);

    // Address: 0x5114f0
    // Signature: Monster::UpdateAnim(int)
    /* auto */ UpdateAnim(int);

    // Address: 0x511100
    // Signature: Monster::CanLRTarget()
    /* auto */ CanLRTarget();

    // Address: 0x511180
    // Signature: Monster::CanParalyze()
    /* auto */ CanParalyze();

    // Address: 0x5111a0
    // Signature: Monster::MinimapDraw(int, int, int)
    /* auto */ MinimapDraw(int, int, int);

    // Address: 0x44c3b0
    // Signature: Monster::SpellTarget()
    /* auto */ SpellTarget();

    // Address: 0x5176c0
    // Signature: Monster::StartCharge(Hittable*)
    /* auto */ StartCharge(Hittable*);

    // Address: 0x5149e0
    // Signature: Monster::TintSprites(int)
    /* auto */ TintSprites(int);

    // Address: 0x512dd0
    // Signature: Monster::AttackTarget(Hittable*)
    /* auto */ AttackTarget(Hittable*);

    // Address: 0x516010
    // Signature: Monster::CanHitTarget(GameObj*)
    /* auto */ CanHitTarget(GameObj*);

    // Address: 0x511150
    // Signature: Monster::CanUseItemOn(Item*)
    /* auto */ CanUseItemOn(Item*);

    // Address: 0x517140
    // Signature: Monster::GetCondition()
    /* auto */ GetCondition();

    // Address: 0x519a00
    // Signature: Monster::PlayHurtAnim()
    /* auto */ PlayHurtAnim();

    // Address: 0x5110b0
    // Signature: Monster::PostGameTick()
    /* auto */ PostGameTick();

    // Address: 0x517720
    // Signature: Monster::StartDigging(int)
    /* auto */ StartDigging(int);

    // Address: 0x517420
    // Signature: Monster::UpdateCharge()
    /* auto */ UpdateCharge();

    // Address: 0x517920
    // Signature: Monster::FinishDigging()
    /* auto */ FinishDigging();

    // Address: 0x516780
    // Signature: Monster::DoThrownPotion(Potion*)
    /* auto */ DoThrownPotion(Potion*);

    // Address: 0x516aa0
    // Signature: Monster::DoThrownWeapon(Weapon*)
    /* auto */ DoThrownWeapon(Weapon*);

    // Address: 0x513690
    // Signature: Monster::GetDescription()
    /* auto */ GetDescription();

    // Address: 0x514e20
    // Signature: Monster::RebuildSprites()
    /* auto */ RebuildSprites();

    // Address: 0x517250
    // Signature: Monster::CanDashAtPlayer()
    /* auto */ CanDashAtPlayer();

    // Address: 0x511f50
    // Signature: Monster::CanTargetPlayer()
    /* auto */ CanTargetPlayer();

    // Address: 0x517f50
    // Signature: Monster::PlayerSightTest()
    /* auto */ PlayerSightTest();

    // Address: 0x517db0
    // Signature: Monster::StartDashAttack(Hittable*)
    /* auto */ StartDashAttack(Hittable*);

    // Address: 0x511fd0
    // Signature: Monster::BeamAttackPlayer()
    /* auto */ BeamAttackPlayer();

    // Address: 0x5199f0
    // Signature: Monster::SpawnQuestDialog()
    /* auto */ SpawnQuestDialog();

    // Address: 0x517aa0
    // Signature: Monster::UpdateDashAttack()
    /* auto */ UpdateDashAttack();

    // Address: 0x512110
    // Signature: Monster::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x511590
    // Signature: Monster::RebuildAttributes()
    /* auto */ RebuildAttributes();

    // Address: 0x5178b0
    // Signature: Monster::SpawnedByDirector()
    /* auto */ SpawnedByDirector();

    // Address: 0x51f7d0
    // Signature: Monster::IsValidTargetMonster()
    /* auto */ IsValidTargetMonster();

    // Address: 0x516080
    // Signature: Monster::PostSpellTextMessage(skillDBEntry*)
    /* auto */ PostSpellTextMessage(skillDBEntry*);

    // Address: 0x5199e0
    // Signature: Monster::SpawnQuestRoleDialog()
    /* auto */ SpawnQuestRoleDialog();

    // Address: 0x511140
    // Signature: Monster::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x5144c0
    // Signature: Monster::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x517a70
    // Signature: Monster::InterruptSpecialAttacks()
    /* auto */ InterruptSpecialAttacks();

    // Address: 0x512170
    // Signature: Monster::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x514520
    // Signature: Monster::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x519e20
    // Signature: Monster::Draw()
    /* auto */ Draw();

    // Address: 0x5121d0
    // Signature: Monster::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x511de0
    // Signature: Monster::Alert(int)
    /* auto */ Alert(int);

    // Address: 0x515f50
    // Signature: Monster::Build()
    /* auto */ Build();

    // Address: 0x51dd00
    // Signature: Monster::Steal()
    /* auto */ Steal();

    // Address: 0x51dcb0
    // Signature: Monster::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x5181e0
    // Signature: Monster::Update()
    /* auto */ Update();

    // Address: 0x513990
    // Signature: Monster::Clicked()
    /* auto */ Clicked();

    // Address: 0x44c410
    // Signature: Monster::GetName()
    /* auto */ GetName();

    // Address: 0x511110
    // Signature: Monster::LRClick()
    /* auto */ LRClick();

    // Address: 0x519b60
    // Signature: Monster::MoveBob()
    /* auto */ MoveBob();

    // Address: 0x51a400
    // Signature: Monster::OnDeath(Hittable*)
    /* auto */ OnDeath(Hittable*);

    // Address: 0x511260
    // Signature: Monster::Overlay()
    /* auto */ Overlay();

    // Address: 0x511120
    // Signature: Monster::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x511d70
    // Signature: Monster::ItemUsed(Item*)
    /* auto */ ItemUsed(Item*);

    // Address: 0x5173d0
    // Signature: Monster::CanCharge(Hittable*)
    /* auto */ CanCharge(Hittable*);

    // Address: 0x44c390
    // Signature: Monster::CanTarget()
    /* auto */ CanTarget();

    // Address: 0x516310
    // Signature: Monster::CastSpell()
    /* auto */ CastSpell();

    // Address: 0x514950
    // Signature: Monster::Direction()
    /* auto */ Direction();

    // Address: 0x5114e0
    // Signature: Monster::Highlight()
    /* auto */ Highlight();

    // Address: 0x44c3a0
    // Signature: Monster::IsMonster()
    /* auto */ IsMonster();

};
