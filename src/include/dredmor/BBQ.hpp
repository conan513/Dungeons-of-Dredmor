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

// Reconstructed class: BBQ
class BBQ : public GameObj {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: BBQ::Save(_IO_FILE*) (Address: 0x4543b0)
    // Slot [ 1]: BBQ::~BBQ() (Address: 0x454d50)
    // Slot [ 2]: BBQ::~BBQ() (Address: 0x454d60)
    // Slot [ 3]: BBQ::GetSerializableID() (Address: 0x454480)
    // Slot [ 4]: BBQ::GetSerializableCompatibilityID() (Address: 0x454420)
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
    // Slot [22]: BBQ::GetName() (Address: 0x454d30)
    // Slot [23]: GameObj::GetDescription() (Address: 0x408190)
    // Slot [24]: BBQ::DestroyObject() (Address: 0x454d20)
    // Slot [25]: GameObj::PostGameTick() (Address: 0x4073c0)
    // Slot [26]: BBQ::PlayerTriesToMoveInto() (Address: 0x454cf0)
    // Slot [27]: GameObj::MonsterSteppedOn(Monster*) (Address: 0x4073e0)
    // Slot [28]: GameObj::SteppedOn() (Address: 0x42e910)
    // Slot [29]: GameObj::Draw() (Address: 0x42eca0)
    // Slot [30]: GameObj::Overlay() (Address: 0x42e8c0)
    // Slot [31]: GameObj::TakeDamage(Hittable*, int, std::string, int, bool) (Address: 0x4073f0)
    // Slot [32]: GameObj::TakeDamage(int, std::string, int, bool) (Address: 0x407400)
    // Slot [33]: GameObj::HitWithWeapon() (Address: 0x407410)
    // Slot [34]: GameObj::HitWithSpell() (Address: 0x407420)
    // Slot [35]: GameObj::UpdateAnim(int) (Address: 0x407610)
    // Slot [36]: BBQ::ItemUsed(Item*) (Address: 0x454720)
    // Slot [37]: GameObj::CanUseItemOn(Item*) (Address: 0x407430)
    // Slot [38]: GameObj::TeleportTo(int, int, Level*, int) (Address: 0x42f980)
    // Slot [39]: BBQ::Tooltip() (Address: 0x454ce0)
    // Slot [40]: GameObj::Highlight() (Address: 0x42ea00)
    // Slot [41]: GameObj::CanPush() (Address: 0x408150)
    // Slot [42]: GameObj::CanLRTarget() (Address: 0x407440)
    // Slot [43]: BBQ::Clicked() (Address: 0x4544e0)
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
    // BBQ::BBQ(_IO_FILE*)  [0x454b00]
    BBQ(_IO_FILE*);
    // BBQ::BBQ()  [0x454a70]
    BBQ();

    // Destructors
    // BBQ::~BBQ()  [0x454d60]
    virtual ~BBQ();
    // BBQ::~BBQ()  [0x454d50]
    virtual ~BBQ();

    // Methods
    // Address: 0x454d20
    // Signature: BBQ::DestroyObject()
    /* auto */ DestroyObject();

    // Address: 0x454480
    // Signature: BBQ::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x454cf0
    // Signature: BBQ::PlayerTriesToMoveInto()
    /* auto */ PlayerTriesToMoveInto();

    // Address: 0x4548d0
    // Signature: BBQ::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x454420
    // Signature: BBQ::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x454930
    // Signature: BBQ::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x4543b0
    // Signature: BBQ::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x454bd0
    // Signature: BBQ::Build()
    /* auto */ Build();

    // Address: 0x454990
    // Signature: BBQ::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x4544e0
    // Signature: BBQ::Clicked()
    /* auto */ Clicked();

    // Address: 0x454d30
    // Signature: BBQ::GetName()
    /* auto */ GetName();

    // Address: 0x454ce0
    // Signature: BBQ::Tooltip()
    /* auto */ Tooltip();

    // Address: 0x454720
    // Signature: BBQ::ItemUsed(Item*)
    /* auto */ ItemUsed(Item*);

};
