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

// Reconstructed class: Player
class Player : public Hittable {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Player::Save(_IO_FILE*) (Address: 0x55b430)
    // Slot [ 1]: Player::~Player() (Address: 0x55f790)
    // Slot [ 2]: Player::~Player() (Address: 0x5600a0)
    // Slot [ 3]: Player::GetSerializableID() (Address: 0x54c790)
    // Slot [ 4]: Player::GetSerializableCompatibilityID() (Address: 0x54c730)
    // Slot [ 5]: GameObj::CopyImportantProperties(GameObj*) (Address: 0x42e940)
    // Slot [ 6]: Hittable::IsHittable() (Address: 0x44c350)
    // Slot [ 7]: GameObj::IsLockable() (Address: 0x4072f0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: GameObj::IsItem() (Address: 0x408140)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: GameObj::RemoteActivation() (Address: 0x407330)
    // Slot [13]: Player::MinimapDraw(int, int, int) (Address: 0x54bc60)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: Hittable::CanParalyze() (Address: 0x452a40)
    // Slot [16]: Player::CanTarget() (Address: 0x567050)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Player::GetName() (Address: 0x567070)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: GameObj::DestroyObject() (Address: 0x4073b0)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: GameObj::PlayerTriesToMoveInto() (Address: 0x4073d0)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: Player::Draw() (Address: 0x54bce0)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: Player::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x54c870)
    // Slot [32]: Player::TakeDamage(int, std::string, int, bool) (Address: 0x54dde0)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: Hittable::UpdateAnim(int) (Address: 0x44f2d0)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: Player::TeleportTo(int, int, Level*, int) (Address: 0x54c540)
    // Slot [39]: GameObj::Tooltip() (Address: 0x41f590)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: Player::Clicked() (Address: 0x567040)
    // Slot [44]: Player::Update() (Address: 0x5560b0)
    // Slot [45]: Hittable::IncParalyzeTimer(int) (Address: 0x44c360)
    // Slot [46]: GameObj::LRClick() (Address: 0x42e8d0)
    // Slot [47]: GameObj::SpellTarget() (Address: 0x407460)
    // Slot [48]: GameObj::SetRoomID(std::string) (Address: 0x42f610)
    // Slot [49]: GameObj::GetRoomID() (Address: 0x42e950)
    // Slot [50]: GameObj::MatchesRoomID(Level*, int, std::string) (Address: 0x42e970)
    // Slot [51]: Player::IsGlobalRoomObject() (Address: 0x567060)
    // Slot [52]: GameObj::SetEvent(std::string) (Address: 0x42f380)
    // Slot [53]: Player::RebuildAttributes() (Address: 0x556dd0)
    // Slot [54]: Hittable::MoveBuff(Buff*, Hittable*) (Address: 0x44f330)
    // Slot [55]: Player::ApplyBuff(Buff*) (Address: 0x555770)
    // Slot [56]: Player::DeapplyBuff(Buff*) (Address: 0x556480)
    // Slot [57]: Player::UpdateBuffs() (Address: 0x5662f0)
    // Slot [58]: Hittable::CountDebuffs(std::string) (Address: 0x44f7c0)
    // Slot [59]: Hittable::IncRootTimer(int) (Address: 0x44c370)
    // Slot [60]: Hittable::CanRoot() (Address: 0x44c380)
    // Slot [61]: Player::AttackAt(int, int) (Address: 0x550290)
    // Slot [62]: Player::GiveZorkmids(int) (Address: 0x54bf30)
    // Slot [63]: Player::TakeZorkmids(int) (Address: 0x54bf00)
    // Slot [64]: Player::UnarmedAttackSFX() (Address: 0x54c7f0)

    // --- Member Functions ---
    // Constructors
    // Player::Player(_IO_FILE*)  [0x5600c0]
    Player(_IO_FILE*);
    // Player::Player()  [0x55ea00]
    Player();

    // Destructors
    // Player::~Player()  [0x5600a0]
    virtual ~Player();
    // Player::~Player()  [0x55f790]
    virtual ~Player();

    // Methods
    // Address: 0x54fdf0
    // Signature: Player::FakeAttack(int, int, std::string const&)
    /* auto */ FakeAttack(int, int, std::string const&);

    // Address: 0x551b80
    // Signature: Player::GiveArmour(char const*, int)
    /* auto */ GiveArmour(char const*, int);

    // Address: 0x551c20
    // Signature: Player::GiveWeapon(char const*, int)
    /* auto */ GiveWeapon(char const*, int);

    // Address: 0x54fd50
    // Signature: Player::HasAbility(char const*)
    /* auto */ HasAbility(char const*);

    // Address: 0x54dde0
    // Signature: Player::TakeDamage(int, std::string, int, bool)
    /* auto */ TakeDamage(int, std::string, int, bool);

    // Address: 0x54c870
    // Signature: Player::TakeDamage(Hittable*, int, std::string, int, bool)
    /* auto */ TakeDamage(Hittable*, int, std::string, int, bool);

    // Address: 0x54c540
    // Signature: Player::TeleportTo(int, int, Level*, int)
    /* auto */ TeleportTo(int, int, Level*, int);

    // Address: 0x556480
    // Signature: Player::DeapplyBuff(Buff*)
    /* auto */ DeapplyBuff(Buff*);

    // Address: 0x550380
    // Signature: Player::DoAStarWalk(int, int)
    /* auto */ DoAStarWalk(int, int);

    // Address: 0x54bc60
    // Signature: Player::MinimapDraw(int, int, int)
    /* auto */ MinimapDraw(int, int, int);

    // Address: 0x5662f0
    // Signature: Player::UpdateBuffs()
    /* auto */ UpdateBuffs();

    // Address: 0x54cc30
    // Signature: Player::BuildSprites()
    /* auto */ BuildSprites();

    // Address: 0x550a30
    // Signature: Player::GiveAndEquip(char const*)
    /* auto */ GiveAndEquip(char const*);

    // Address: 0x54bf30
    // Signature: Player::GiveZorkmids(int)
    /* auto */ GiveZorkmids(int);

    // Address: 0x556730
    // Signature: Player::HaveLockpick()
    /* auto */ HaveLockpick();

    // Address: 0x551980
    // Signature: Player::ParalyzeLoop()
    /* auto */ ParalyzeLoop();

    // Address: 0x54bf00
    // Signature: Player::TakeZorkmids(int)
    /* auto */ TakeZorkmids(int);

    // Address: 0x5d58b0
    // Signature: Player::FilterRecipes()
    /* auto */ FilterRecipes();

    // Address: 0x556610
    // Signature: Player::AllocatePoints()
    /* auto */ AllocatePoints();

    // Address: 0x54cbf0
    // Signature: Player::GetHPRegenRate()
    /* auto */ GetHPRegenRate();

    // Address: 0x556a70
    // Signature: Player::GiveExperience(int, Monster*)
    /* auto */ GiveExperience(int, Monster*);

    // Address: 0x556700
    // Signature: Player::LevelCharacter(int)
    /* auto */ LevelCharacter(int);

    // Address: 0x54cba0
    // Signature: Player::MushroomEffect(int)
    /* auto */ MushroomEffect(int);

    // Address: 0x54f1e0
    // Signature: Player::SetTakingDamage()
    /* auto */ SetTakingDamage();

    // Address: 0x54f140
    // Signature: Player::ClearAttackBuffs()
    /* auto */ ClearAttackBuffs();

    // Address: 0x555a50
    // Signature: Player::RestorePolymorph()
    /* auto */ RestorePolymorph();

    // Address: 0x54c7f0
    // Signature: Player::UnarmedAttackSFX()
    /* auto */ UnarmedAttackSFX();

    // Address: 0x54f270
    // Signature: Player::FinishCurrentWalk()
    /* auto */ FinishCurrentWalk();

    // Address: 0x54c790
    // Signature: Player::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x54cc10
    // Signature: Player::getSPRegenCounter()
    /* auto */ getSPRegenCounter();

    // Address: 0x556dd0
    // Signature: Player::RebuildAttributes()
    /* auto */ RebuildAttributes();

    // Address: 0x550750
    // Signature: Player::GiveAndEquipArmour(char const*, int)
    /* auto */ GiveAndEquipArmour(char const*, int);

    // Address: 0x551790
    // Signature: Player::GiveAndEquipWeapon(char const*, int)
    /* auto */ GiveAndEquipWeapon(char const*, int);

    // Address: 0x54bf70
    // Signature: Player::GiveAndEquipWeapon(char const*, int) [clone .clone.180]
    /* auto */ GiveAndEquipWeapon(char const*, int);

    // Address: 0x567060
    // Signature: Player::IsGlobalRoomObject()
    /* auto */ IsGlobalRoomObject();

    // Address: 0x54cae0
    // Signature: Player::RemoveInvisibility()
    /* auto */ RemoveInvisibility();

    // Address: 0x556db0
    // Signature: Player::SetCurrentSpellBar(int)
    /* auto */ SetCurrentSpellBar(int);

    // Address: 0x551de0
    // Signature: Player::FixPolymorphSprites()
    /* auto */ FixPolymorphSprites();

    // Address: 0x5519b0
    // Signature: Player::ApplyDrunkennessBuffs()
    /* auto */ ApplyDrunkennessBuffs();

    // Address: 0x550a90
    // Signature: Player::BuildPlayerFromSkills()
    /* auto */ BuildPlayerFromSkills();

    // Address: 0x54c950
    // Signature: Player::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x54ca10
    // Signature: Player::UpdateSpellsForEquipment()
    /* auto */ UpdateSpellsForEquipment();

    // Address: 0x54c730
    // Signature: Player::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x54c9b0
    // Signature: Player::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x54bce0
    // Signature: Player::Draw()
    /* auto */ Draw();

    // Address: 0x55b430
    // Signature: Player::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x54dd00
    // Signature: Player::Build()
    /* auto */ Build();

    // Address: 0x54fbe0
    // Signature: Player::Drown()
    /* auto */ Drown();

    // Address: 0x5662a0
    // Signature: Player::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x5568d0
    // Signature: Player::Digest()
    /* auto */ Digest();

    // Address: 0x5560b0
    // Signature: Player::Update()
    /* auto */ Update();

    // Address: 0x54f3e0
    // Signature: Player::WalkTo(int, int, float)
    /* auto */ WalkTo(int, int, float);

    // Address: 0x567040
    // Signature: Player::Clicked()
    /* auto */ Clicked();

    // Address: 0x567070
    // Signature: Player::GetName()
    /* auto */ GetName();

    // Address: 0x54dd20
    // Signature: Player::SetIdle()
    /* auto */ SetIdle();

    // Address: 0x550290
    // Signature: Player::AttackAt(int, int)
    /* auto */ AttackAt(int, int);

    // Address: 0x54f980
    // Signature: Player::DashLoop()
    /* auto */ DashLoop();

    // Address: 0x556710
    // Signature: Player::GetTitle()
    /* auto */ GetTitle();

    // Address: 0x555770
    // Signature: Player::ApplyBuff(Buff*)
    /* auto */ ApplyBuff(Buff*);

    // Address: 0x556890
    // Signature: Player::CanDigest()
    /* auto */ CanDigest();

    // Address: 0x567050
    // Signature: Player::CanTarget()
    /* auto */ CanTarget();

    // Address: 0x554f60
    // Signature: Player::Polymorph(monDBEntry*)
    /* auto */ Polymorph(monDBEntry*);

    // Address: 0x5518d0
    // Signature: Player::SleepLoop()
    /* auto */ SleepLoop();

};
