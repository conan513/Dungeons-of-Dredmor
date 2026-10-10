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

// Reconstructed class: ShopPedestal
class ShopPedestal : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: ShopPedestal::Save(_IO_FILE*) (Address: 0x448f10)
    // Slot [ 1]: ShopPedestal::~ShopPedestal() (Address: 0x44c530)
    // Slot [ 2]: ShopPedestal::~ShopPedestal() (Address: 0x44c540)
    // Slot [ 3]: ShopPedestal::GetSerializableID() (Address: 0x449060)
    // Slot [ 4]: ShopPedestal::GetSerializableCompatibilityID() (Address: 0x449000)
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
    // Slot [22]: ShopPedestal::GetName() (Address: 0x44c500)
    // Slot [23]: ShopPedestal::GetDescription() (Address: 0x44c7f0)
    // Slot [24]: ShopPedestal::DestroyObject() (Address: 0x44c520)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: GameObj::PlayerTriesToMoveInto() (Address: 0x4073d0)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: ShopPedestal::Draw() (Address: 0x448ed0)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: ShopPedestal::ItemUsed(Item*) (Address: 0x448d90)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: ShopPedestal::Tooltip() (Address: 0x44c3c0)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: ShopPedestal::Clicked() (Address: 0x44ada0)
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
    // ShopPedestal::ShopPedestal(_IO_FILE*)  [0x44b330]
    ShopPedestal(_IO_FILE*);
    // ShopPedestal::ShopPedestal()  [0x44b2b0]
    ShopPedestal();

    // Destructors
    // ShopPedestal::~ShopPedestal()  [0x44c540]
    virtual ~ShopPedestal();
    // ShopPedestal::~ShopPedestal()  [0x44c530]
    virtual ~ShopPedestal();

    // Methods
    // Address: 0x44c520
    // Signature: ShopPedestal::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x44c7f0
    // Signature: ShopPedestal::GetDescription()
    /* auto */ GetDescription();

    // Address: 0x449060
    // Signature: ShopPedestal::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x44b0c0
    // Signature: ShopPedestal::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x449000
    // Signature: ShopPedestal::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x44b120
    // Signature: ShopPedestal::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x448ed0
    // Signature: ShopPedestal::Draw()
    /* auto */ Draw();

    // Address: 0x448f10
    // Signature: ShopPedestal::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x44b440
    // Signature: ShopPedestal::Build()
    /* auto */ Build();

    // Address: 0x44b180
    // Signature: ShopPedestal::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x44ada0
    // Signature: ShopPedestal::Clicked()
    /* auto */ Clicked();

    // Address: 0x44c500
    // Signature: ShopPedestal::GetName()
    /* auto */ GetName();

    // Address: 0x44c3c0
    // Signature: ShopPedestal::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x448d90
    // Signature: ShopPedestal::ItemUsed(Item*)
    /* auto */ ItemUsed(Item*);

};
