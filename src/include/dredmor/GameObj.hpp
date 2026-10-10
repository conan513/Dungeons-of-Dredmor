#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "Serializable.hpp"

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

// Reconstructed class: GameObj
class GameObj : public Serializable {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: GameObj::Save(_IO_FILE*) (Address: 0x42f010)
    // Slot [ 1]: GameObj::~GameObj() (Address: 0x42f480)
    // Slot [ 2]: GameObj::~GameObj() (Address: 0x42f5f0)
    // Slot [ 3]: GameObj::GetSerializableID() (Address: 0x42efb0)
    // Slot [ 4]: GameObj::GetSerializableCompatibilityID() (Address: 0x42ef50)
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
    // Slot [22]: GameObj::GetName() (Address: 0x430060)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: GameObj::DestroyObject() (Address: 0x4073b0)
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
    // GameObj::GameObj(_IO_FILE*)  [0x42fb00]
    GameObj(_IO_FILE*);
    // GameObj::GameObj()  [0x42f860]
    GameObj();

    // Destructors
    // GameObj::~GameObj()  [0x42f5f0]
    virtual ~GameObj();
    // GameObj::~GameObj()  [0x42f480]
    virtual ~GameObj();

    // Methods
    // Address: 0x4072e0
    // Signature: GameObj::IsHittable()
    /* auto */ IsHittable();

    // Address: 0x4072f0
    // Signature: GameObj::IsLockable()
    /* auto */ IsLockable();

    // Address: 0x407400
    // Signature: GameObj::TakeDamage(int, std::string, int, bool)
    /* auto */ TakeDamage(int, std::string, int, bool);

    // Address: 0x4073f0
    // Signature: GameObj::TakeDamage(Hittable*, int, std::string, int, bool)
    /* auto */ TakeDamage(Hittable*, int, std::string, int, bool);

    // Address: 0x42f980
    // Signature: GameObj::TeleportTo(int, int, Level*, int)
    /* auto */ TeleportTo(int, int, Level*, int);

    // Address: 0x407610
    // Signature: GameObj::UpdateAnim(int)
    /* auto */ UpdateAnim(int);

    // Address: 0x42f910
    // Signature: GameObj::AdjToPlayer()
    /* auto */ AdjToPlayer();

    // Address: 0x407440
    // Signature: GameObj::CanLRTarget()
    /* auto */ CanLRTarget();

    // Address: 0x407340
    // Signature: GameObj::CanParalyze()
    /* auto */ CanParalyze();

    // Address: 0x42e920
    // Signature: GameObj::MinimapDraw(int, int, int)
    /* auto */ MinimapDraw(int, int, int);

    // Address: 0x407460
    // Signature: GameObj::SpellTarget()
    /* auto */ SpellTarget();

    // Address: 0x407430
    // Signature: GameObj::CanUseItemOn(Item*)
    /* auto */ CanUseItemOn(Item*);

    // Address: 0x407320
    // Signature: GameObj::DoClicksLast()
    /* auto */ DoClicksLast();

    // Address: 0x407420
    // Signature: GameObj::HitWithSpell()
    /* auto */ HitWithSpell();

    // Address: 0x4073c0
    // Signature: GameObj::PostGameTick()
    /* auto */ PostGameTick();

    // Address: 0x4073b0
    // Signature: GameObj::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x407410
    // Signature: GameObj::HitWithWeapon()
    /* auto */ HitWithWeapon();

    // Address: 0x407390
    // Signature: GameObj::IsActivatable()
    /* auto */ IsActivatable();

    // Address: 0x42e970
    // Signature: GameObj::MatchesRoomID(Level*, int, std::string)
    /* auto */ MatchesRoomID(Level*, int, std::string);

    // Address: 0x408190
    // Signature: GameObj::GetDescription()
    /* auto */ GetDescription();

    // Address: 0x42e930
    // Signature: GameObj::MinimapTooltip()
    /* auto */ MinimapTooltip();

    // Address: 0x407450
    // Signature: GameObj::IncParalyzeTimer(int)
    /* auto */ IncParalyzeTimer(int);

    // Address: 0x4073e0
    // Signature: GameObj::MonsterSteppedOn(Monster*)
    /* auto */ MonsterSteppedOn(Monster*);

    // Address: 0x407330
    // Signature: GameObj::RemoteActivation()
    /* auto */ RemoteActivation();

    // Address: 0x42efb0
    // Signature: GameObj::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x407300
    // Signature: GameObj::IsLeverUnlockable()
    /* auto */ IsLeverUnlockable();

    // Address: 0x407470
    // Signature: GameObj::IsGlobalRoomObject()
    /* auto */ IsGlobalRoomObject();

    // Address: 0x4073d0
    // Signature: GameObj::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x42e940
    // Signature: GameObj::CopyImportantProperties(GameObj*)
    /* auto */ CopyImportantProperties(GameObj*);

    // Address: 0x42f7a0
    // Signature: GameObj::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x42ef50
    // Signature: GameObj::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x42f800
    // Signature: GameObj::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x42eca0
    // Signature: GameObj::Draw()
    /* auto */ Draw();

    // Address: 0x42f010
    // Signature: GameObj::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x42f900
    // Signature: GameObj::Build()
    /* auto */ Build();

    // Address: 0x42ff70
    // Signature: GameObj::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x408140
    // Signature: GameObj::IsItem()
    /* auto */ IsItem();

    // Address: 0x42e900
    // Signature: GameObj::Update()
    /* auto */ Update();

    // Address: 0x408150
    // Signature: GameObj::CanPush()
    /* auto */ CanPush();

    // Address: 0x42e8f0
    // Signature: GameObj::Clicked()
    /* auto */ Clicked();

    // Address: 0x430060
    // Signature: GameObj::GetName()
    /* auto */ GetName();

    // Address: 0x407310
    // Signature: GameObj::IsAnvil()
    /* auto */ IsAnvil();

    // Address: 0x4073a0
    // Signature: GameObj::IsClock()
    /* auto */ IsClock();

    // Address: 0x407380
    // Signature: GameObj::IsLever()
    /* auto */ IsLever();

    // Address: 0x42e8d0
    // Signature: GameObj::LRClick()
    /* auto */ LRClick();

    // Address: 0x42e8c0
    // Signature: GameObj::Overlay()
    /* auto */ Overlay();

    // Address: 0x41f590
    // Signature: GameObj::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x42e8e0
    // Signature: GameObj::ItemUsed(Item*)
    /* auto */ ItemUsed(Item*);

    // Address: 0x42f380
    // Signature: GameObj::SetEvent(std::string)
    /* auto */ SetEvent(std::string);

    // Address: 0x407350
    // Signature: GameObj::CanTarget()
    /* auto */ CanTarget();

    // Address: 0x42e950
    // Signature: GameObj::GetRoomID()
    /* auto */ GetRoomID();

    // Address: 0x42ea00
    // Signature: GameObj::Highlight()
    /* auto */ Highlight();

    // Address: 0x407370
    // Signature: GameObj::IsBlocker()
    /* auto */ IsBlocker();

    // Address: 0x407360
    // Signature: GameObj::IsMonster()
    /* auto */ IsMonster();

    // Address: 0x42f610
    // Signature: GameObj::SetRoomID(std::string)
    /* auto */ SetRoomID(std::string);

    // Address: 0x42e910
    // Signature: GameObj::SteppedOn()
    /* auto */ SteppedOn();

};
