#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

#include "Item.hpp"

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

// Reconstructed class: Armour
class Armour : public Item {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Armour::Save(_IO_FILE*) (Address: 0x43fd50)
    // Slot [ 1]: Armour::~Armour() (Address: 0x443000)
    // Slot [ 2]: Armour::~Armour() (Address: 0x442db0)
    // Slot [ 3]: Armour::GetSerializableID() (Address: 0x43fcf0)
    // Slot [ 4]: Armour::GetSerializableCompatibilityID() (Address: 0x43fc90)
    // Slot [ 5]: Item::CopyImportantProperties(GameObj*) (Address: 0x46b7e0)
    // Slot [ 6]: GameObj::IsHittable() (Address: 0x4072e0)
    // Slot [ 7]: GameObj::IsLockable() (Address: 0x4072f0)
    // Slot [ 8]: GameObj::IsLeverUnlockable() (Address: 0x407300)
    // Slot [ 9]: GameObj::IsAnvil() (Address: 0x407310)
    // Slot [10]: Item::IsItem() (Address: 0x4074c0)
    // Slot [11]: GameObj::DoClicksLast() (Address: 0x407320)
    // Slot [12]: GameObj::RemoteActivation() (Address: 0x407330)
    // Slot [13]: Item::MinimapDraw(int, int, int) (Address: 0x46b650)
    // Slot [14]: GameObj::MinimapTooltip() (Address: 0x42e930)
    // Slot [15]: GameObj::CanParalyze() (Address: 0x407340)
    // Slot [16]: GameObj::CanTarget() (Address: 0x407350)
    // Slot [17]: GameObj::IsMonster() (Address: 0x407360)
    // Slot [18]: GameObj::IsBlocker() (Address: 0x407370)
    // Slot [19]: GameObj::IsLever() (Address: 0x407380)
    // Slot [20]: GameObj::IsActivatable() (Address: 0x407390)
    // Slot [21]: GameObj::IsClock() (Address: 0x4073a0)
    // Slot [22]: Item::GetName() (Address: 0x407500)
    // Slot [23]: Item::GetDescription() (Address: 0x442cb0)
    // Slot [24]: GameObj::DestroyObject() (Address: 0x4073b0)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: GameObj::PlayerTriesToMoveInto() (Address: 0x4073d0)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: Item::SteppedOn() (Address: 0x46b830)
    // Slot [29]: Item::Draw() (Address: 0x46b910)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: GameObj::ItemUsed(Item*) (Address: 0x42e8e0)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: Item::TeleportTo(int, int, Level*, int) (Address: 0x46b820)
    // Slot [39]: Item::Tooltip() (Address: 0x4074a0)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: Item::CanPush() (Address: 0x407490)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: Item::Clicked() (Address: 0x46c510)
    // Slot [44]: GameObj::Update() (Address: 0x42e900)
    // Slot [45]: GameObj::IncParalyzeTimer(int) (Address: 0x407450)
    // Slot [46]: GameObj::LRClick() (Address: 0x42e8d0)
    // Slot [47]: GameObj::SpellTarget() (Address: 0x407460)
    // Slot [48]: GameObj::SetRoomID(std::string) (Address: 0x42f610)
    // Slot [49]: GameObj::GetRoomID() (Address: 0x42e950)
    // Slot [50]: GameObj::MatchesRoomID(Level*, int, std::string) (Address: 0x42e970)
    // Slot [51]: GameObj::IsGlobalRoomObject() (Address: 0x407470)
    // Slot [52]: GameObj::SetEvent(std::string) (Address: 0x42f380)
    // Slot [53]: Armour::GetShopCost() (Address: 0x43f370)
    // Slot [54]: Armour::InventoryRightClicked() (Address: 0x43f750)
    // Slot [55]: Item::IsSkillItem() (Address: 0x407480)
    // Slot [56]: Armour::CanEquipOnAnatomy(int) (Address: 0x43f2a0)
    // Slot [57]: Armour::EquipOnPlayer(int) (Address: 0x442620)
    // Slot [58]: Armour::DeEquipOnPlayer(int) (Address: 0x440540)
    // Slot [59]: Item::PutInInventory() (Address: 0x46c3b0)
    // Slot [60]: Armour::CanAutoLoot() (Address: 0x43f360)
    // Slot [61]: Item::OnCharTooltip() (Address: 0x4074b0)
    // Slot [62]: Item::GetLevel() (Address: 0x442b50)
    // Slot [63]: Armour::IsArtifact() (Address: 0x442b60)
    // Slot [64]: Armour::GetToolTipText() (Address: 0x443250)
    // Slot [65]: Armour::GetGameplayText() (Address: 0x4433c0)
    // Slot [66]: Armour::GetItemClassName() (Address: 0x442b70)
    // Slot [67]: Item::InUseTooltip(GameObj*) (Address: 0x4074e0)
    // Slot [68]: Armour::DrawQualityIcon(int, int) (Address: 0x43f6e0)
    // Slot [69]: Armour::GetItemName() (Address: 0x440c10)
    // Slot [70]: Item::UsedOnTile(int, int, Hittable*) (Address: 0x46b590)
    // Slot [71]: Item::UsedOn(GameObj*, Hittable*) (Address: 0x46b580)

    // --- Member Functions ---
    // Constructors
    // Armour::Armour(itemDBEntry*, int)  [0x441fe0]
    Armour(itemDBEntry*, int);
    // Armour::Armour(_IO_FILE*)  [0x440fa0]
    Armour(_IO_FILE*);

    // Destructors
    // Armour::~Armour()  [0x442db0]
    virtual ~Armour();
    // Armour::~Armour()  [0x443000]
    virtual ~Armour();

    // Methods
    // Address: 0x442b60
    // Signature: Armour::IsArtifact()
    /* auto */ IsArtifact();

    // Address: 0x43f360
    // Signature: Armour::CanAutoLoot()
    /* auto */ CanAutoLoot();

    // Address: 0x440c10
    // Signature: Armour::GetItemName()
    /* auto */ GetItemName();

    // Address: 0x43f370
    // Signature: Armour::GetShopCost()
    /* auto */ GetShopCost();

    // Address: 0x442620
    // Signature: Armour::EquipOnPlayer(int)
    /* auto */ EquipOnPlayer(int);

    // Address: 0x443250
    // Signature: Armour::GetToolTipText()
    /* auto */ GetToolTipText();

    // Address: 0x440540
    // Signature: Armour::DeEquipOnPlayer(int)
    /* auto */ DeEquipOnPlayer(int);

    // Address: 0x43f6e0
    // Signature: Armour::DrawQualityIcon(int, int)
    /* auto */ DrawQualityIcon(int, int);

    // Address: 0x4433c0
    // Signature: Armour::GetGameplayText()
    /* auto */ GetGameplayText();

    // Address: 0x442b70
    // Signature: Armour::GetItemClassName()
    /* auto */ GetItemClassName();

    // Address: 0x43f2a0
    // Signature: Armour::CanEquipOnAnatomy(int)
    /* auto */ CanEquipOnAnatomy(int);

    // Address: 0x43fcf0
    // Signature: Armour::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x43f750
    // Signature: Armour::InventoryRightClicked()
    /* auto */ InventoryRightClicked();

    // Address: 0x440d90
    // Signature: Armour::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x43fc90
    // Signature: Armour::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x440df0
    // Signature: Armour::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x43fd50
    // Signature: Armour::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x440e50
    // Signature: Armour::Build()
    /* auto */ Build();

    // Address: 0x441f90
    // Signature: Armour::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x4424f0
    // Signature: Armour::FixBuffs(int)
    /* auto */ FixBuffs(int);

};
