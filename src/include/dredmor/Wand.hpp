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

// Reconstructed class: Wand
class Wand : public Item {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Wand::Save(_IO_FILE*) (Address: 0x406510)
    // Slot [ 1]: Wand::~Wand() (Address: 0x407620)
    // Slot [ 2]: Wand::~Wand() (Address: 0x407630)
    // Slot [ 3]: Wand::GetSerializableID() (Address: 0x4064b0)
    // Slot [ 4]: Wand::GetSerializableCompatibilityID() (Address: 0x406450)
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
    // Slot [23]: Wand::GetDescription() (Address: 0x406400)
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
    // Slot [53]: Item::GetShopCost() (Address: 0x46b5f0)
    // Slot [54]: Wand::InventoryRightClicked() (Address: 0x4075d0)
    // Slot [55]: Item::IsSkillItem() (Address: 0x407480)
    // Slot [56]: Item::CanEquipOnAnatomy(int) (Address: 0x46b530)
    // Slot [57]: Item::EquipOnPlayer(int) (Address: 0x46b540)
    // Slot [58]: Item::DeEquipOnPlayer(int) (Address: 0x46b550)
    // Slot [59]: Item::PutInInventory() (Address: 0x46c3b0)
    // Slot [60]: Wand::CanAutoLoot() (Address: 0x4063f0)
    // Slot [61]: Item::OnCharTooltip() (Address: 0x4074b0)
    // Slot [62]: Wand::GetLevel() (Address: 0x407520)
    // Slot [63]: Item::IsArtifact() (Address: 0x4074d0)
    // Slot [64]: Wand::GetToolTipText() (Address: 0x407570)
    // Slot [65]: Item::GetGameplayText() (Address: 0x407550)
    // Slot [66]: Wand::GetItemClassName() (Address: 0x407530)
    // Slot [67]: Item::InUseTooltip(GameObj*) (Address: 0x4074e0)
    // Slot [68]: Item::DrawQualityIcon(int, int) (Address: 0x4074f0)
    // Slot [69]: Wand::GetItemName() (Address: 0x406600)
    // Slot [70]: Wand::UsedOnTile(int, int, Hittable*) (Address: 0x406710)
    // Slot [71]: Wand::UsedOn(GameObj*, Hittable*) (Address: 0x4069c0)

    // --- Member Functions ---
    // Constructors
    // Wand::Wand(itemDBEntry*)  [0x406e20]
    Wand(itemDBEntry*);
    // Wand::Wand(_IO_FILE*)  [0x406f30]
    Wand(_IO_FILE*);

    // Destructors
    // Wand::~Wand()  [0x407630]
    virtual ~Wand();
    // Wand::~Wand()  [0x407620]
    virtual ~Wand();

    // Methods
    // Address: 0x406710
    // Signature: Wand::UsedOnTile(int, int, Hittable*)
    /* auto */ UsedOnTile(int, int, Hittable*);

    // Address: 0x4063f0
    // Signature: Wand::CanAutoLoot()
    /* auto */ CanAutoLoot();

    // Address: 0x406600
    // Signature: Wand::GetItemName()
    /* auto */ GetItemName();

    // Address: 0x406400
    // Signature: Wand::GetDescription()
    /* auto */ GetDescription();

    // Address: 0x407570
    // Signature: Wand::GetToolTipText()
    /* auto */ GetToolTipText();

    // Address: 0x407530
    // Signature: Wand::GetItemClassName()
    /* auto */ GetItemClassName();

    // Address: 0x4064b0
    // Signature: Wand::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x4075d0
    // Signature: Wand::InventoryRightClicked()
    /* auto */ InventoryRightClicked();

    // Address: 0x406d60
    // Signature: Wand::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x406450
    // Signature: Wand::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x406dc0
    // Signature: Wand::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x406510
    // Signature: Wand::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x407210
    // Signature: Wand::Build()
    /* auto */ Build();

    // Address: 0x4071c0
    // Signature: Wand::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x4069c0
    // Signature: Wand::UsedOn(GameObj*, Hittable*)
    /* auto */ UsedOn(GameObj*, Hittable*);

    // Address: 0x407520
    // Signature: Wand::GetLevel()
    /* auto */ GetLevel();

};
