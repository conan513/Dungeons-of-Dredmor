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

// Reconstructed class: Level
class Level : public Serializable {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: Level::Save(_IO_FILE*) (Address: 0x482470)
    // Slot [ 1]: Level::~Level() (Address: 0x484030)
    // Slot [ 2]: Level::~Level() (Address: 0x484510)
    // Slot [ 3]: Level::GetSerializableID() (Address: 0x473ab0)
    // Slot [ 4]: Level::GetSerializableCompatibilityID() (Address: 0x473a50)
    // Slot [ 5]: Level::CanSpawnMonster(monDBEntry*, bool) (Address: 0x473ca0)
    // Slot [ 6]: Level::InitNew() (Address: 0x4736d0)
    // Slot [ 7]: Level::GenLevelContent(int, int) (Address: 0x483260)
    // Slot [ 8]: Level::GenLevelContentRoomTest(char const*, int, int) (Address: 0x4387c0)
    // Slot [ 9]: Level::GenLevelContentTutorial(char const*, int, int) (Address: 0x438f80)
    // Slot [10]: Level::GenLevelContentMinibranch(int, int, int) (Address: 0x437740)
    // Slot [11]: Level::CanAscendDescend() (Address: 0x4874e0)
    // Slot [12]: Level::AscendDescendFailureMessage() (Address: 0x487500)
    // Slot [13]: Level::NewMonster(monDBEntry*) (Address: 0x4737a0)

    // --- Member Functions ---
    // Constructors
    // Level::Level(int, int)  [0x483bd0]
    Level(int, int);
    // Level::Level(_IO_FILE*)  [0x486a10]
    Level(_IO_FILE*);
    // Level::Level()  [0x475480]
    Level();

    // Destructors
    // Level::~Level()  [0x484510]
    virtual ~Level();
    // Level::~Level()  [0x484030]
    virtual ~Level();

    // Methods
    // Address: 0x431020
    // Signature: Level::BuildDoors()
    /* auto */ BuildDoors();

    // Address: 0x486e80
    // Signature: Level::IsEventSet(int, std::string, std::string)
    /* auto */ IsEventSet(int, std::string, std::string);

    // Address: 0x487750
    // Signature: Level::IsNotWater(int, int)
    /* auto */ IsNotWater(int, int);

    // Address: 0x4737a0
    // Signature: Level::NewMonster(monDBEntry*)
    /* auto */ NewMonster(monDBEntry*);

    // Address: 0x47fe40
    // Signature: Level::SpawnHorde(int, int, Quest*, char const*, int, int)
    /* auto */ SpawnHorde(int, int, Quest*, char const*, int, int);

    // Address: 0x4313a0
    // Signature: Level::BuildStairs()
    /* auto */ BuildStairs();

    // Address: 0x483fe0
    // Signature: Level::ClearEvents()
    /* auto */ ClearEvents();

    // Address: 0x4805c0
    // Signature: Level::GenTreasure(bool, bool)
    /* auto */ GenTreasure(bool, bool);

    // Address: 0x473dd0
    // Signature: Level::GenTreasure(bool, bool) [clone .clone.583]
    /* auto */ GenTreasure(bool, bool);

    // Address: 0x482f00
    // Signature: Level::RemoveObject(GameObj*)
    /* auto */ RemoveObject(GameObj*);

    // Address: 0x5483b0
    // Signature: Level::ResetVisible()
    /* auto */ ResetVisible();

    // Address: 0x4778b0
    // Signature: Level::SpawnBlocker()
    /* auto */ SpawnBlocker();

    // Address: 0x4850a0
    // Signature: Level::SpawnMonster(int, int, bool, bool, bool, bool)
    /* auto */ SpawnMonster(int, int, bool, bool, bool, bool);

    // Address: 0x480de0
    // Signature: Level::GenConsumable()
    /* auto */ GenConsumable();

    // Address: 0x474f60
    // Signature: Level::IsBoringFloor(int)
    /* auto */ IsBoringFloor(int);

    // Address: 0x481ba0
    // Signature: Level::SpawnTreasure(bool)
    /* auto */ SpawnTreasure(bool);

    // Address: 0x483010
    // Signature: Level::SpawnZorkmids(int, int)
    /* auto */ SpawnZorkmids(int, int);

    // Address: 0x478050
    // Signature: Level::SquareVisited(int, int)
    /* auto */ SquareVisited(int, int);

    // Address: 0x4353d0
    // Signature: Level::WriteTemplate(RoomTemplate*, int, int, int)
    /* auto */ WriteTemplate(RoomTemplate*, int, int, int);

    // Address: 0x54abe0
    // Signature: Level::CalcVisibility(int, int)
    /* auto */ CalcVisibility(int, int);

    // Address: 0x4780a0
    // Signature: Level::GenLevelGFXRep(int, int, int, int)
    /* auto */ GenLevelGFXRep(int, int, int, int);

    // Address: 0x473ca0
    // Signature: Level::CanSpawnMonster(monDBEntry*, bool)
    /* auto */ CanSpawnMonster(monDBEntry*, bool);

    // Address: 0x483260
    // Signature: Level::GenLevelContent(int, int)
    /* auto */ GenLevelContent(int, int);

    // Address: 0x477660
    // Signature: Level::HighlightSquare(int, int)
    /* auto */ HighlightSquare(int, int);

    // Address: 0x4848a0
    // Signature: Level::LoadRoomScripts(_IO_FILE*)
    /* auto */ LoadRoomScripts(_IO_FILE*);

    // Address: 0x4822f0
    // Signature: Level::SaveRoomScripts(_IO_FILE*)
    /* auto */ SaveRoomScripts(_IO_FILE*);

    // Address: 0x482230
    // Signature: Level::AngerShopkeepers()
    /* auto */ AngerShopkeepers();

    // Address: 0x4874e0
    // Signature: Level::CanAscendDescend()
    /* auto */ CanAscendDescend();

    // Address: 0x439740
    // Signature: Level::GenLevelContent1(int, int)
    /* auto */ GenLevelContent1(int, int);

    // Address: 0x4775f0
    // Signature: Level::GoodDoorLocation(int, int)
    /* auto */ GoodDoorLocation(int, int);

    // Address: 0x47f8e0
    // Signature: Level::MonsterCanMoveTo(GameObj*, int, int, int)
    /* auto */ MonsterCanMoveTo(GameObj*, int, int, int);

    // Address: 0x6307e0
    // Signature: Level::SpawnMagicBoxKey()
    /* auto */ SpawnMagicBoxKey();

    // Address: 0x473ab0
    // Signature: Level::GetSerializableID()
    /* auto */ GetSerializableID();

    // Address: 0x47fa90
    // Signature: Level::SpawnNamedMonster(std::string, int)
    /* auto */ SpawnNamedMonster(std::string, int);

    // Address: 0x484a60
    // Signature: Level::DoRoomTriggerLogic()
    /* auto */ DoRoomTriggerLogic();

    // Address: 0x5485c0
    // Signature: Level::MakeAllSquaresSeen()
    /* auto */ MakeAllSquaresSeen();

    // Address: 0x4752c0
    // Signature: Level::PassableOnAllSides(int, int)
    /* auto */ PassableOnAllSides(int, int);

    // Address: 0x431520
    // Signature: Level::BuildDoorsAndStairs()
    /* auto */ BuildDoorsAndStairs();

    // Address: 0x477690
    // Signature: Level::ForceShopkeeperMove(int)
    /* auto */ ForceShopkeeperMove(int);

    // Address: 0x480fd0
    // Signature: Level::GenerateSecretDoors()
    /* auto */ GenerateSecretDoors();

    // Address: 0x478020
    // Signature: Level::numMonstersPerLevel(int)
    /* auto */ numMonstersPerLevel(int);

    // Address: 0x4306f0
    // Signature: Level::ScanRoomForTemplate(RoomTemplate*, int, int)
    /* auto */ ScanRoomForTemplate(RoomTemplate*, int, int);

    // Address: 0x430de0
    // Signature: Level::SpawnWizardGraffiti()
    /* auto */ SpawnWizardGraffiti();

    // Address: 0x484f00
    // Signature: Level::IncreaseSuccessCount(int, int)
    /* auto */ IncreaseSuccessCount(int, int);

    // Address: 0x4829d0
    // Signature: Level::ObjectMatchingRoomID(int, std::string)
    /* auto */ ObjectMatchingRoomID(int, std::string);

    // Address: 0x421280
    // Signature: Level::GetRandomMonsterLevel()
    /* auto */ GetRandomMonsterLevel();

    // Address: 0x4308d0
    // Signature: Level::PunchOutDungeonContent()
    /* auto */ PunchOutDungeonContent();

    // Address: 0x484f90
    // Signature: Level::RegisterSpawnedMonster(monDBEntry*)
    /* auto */ RegisterSpawnedMonster(monDBEntry*);

    // Address: 0x475260
    // Signature: Level::SquareContainsVisBlock(int, int)
    /* auto */ SquareContainsVisBlock(int, int);

    // Address: 0x477620
    // Signature: Level::ClearHighlightedSquares()
    /* auto */ ClearHighlightedSquares();

    // Address: 0x4387c0
    // Signature: Level::GenLevelContentRoomTest(char const*, int, int)
    /* auto */ GenLevelContentRoomTest(char const*, int, int);

    // Address: 0x438f80
    // Signature: Level::GenLevelContentTutorial(char const*, int, int)
    /* auto */ GenLevelContentTutorial(char const*, int, int);

    // Address: 0x474be0
    // Signature: Level::GetStaticSerializableID()
    /* auto */ GetStaticSerializableID();

    // Address: 0x4821e0
    // Signature: Level::SpawnTreasureAtLocation(int, int)
    /* auto */ SpawnTreasureAtLocation(int, int);

    // Address: 0x437740
    // Signature: Level::GenLevelContentMinibranch(int, int, int)
    /* auto */ GenLevelContentMinibranch(int, int, int);

    // Address: 0x474f90
    // Signature: Level::SquareContainsObstruction(int, int, int, int)
    /* auto */ SquareContainsObstruction(int, int, int, int);

    // Address: 0x487500
    // Signature: Level::AscendDescendFailureMessage()
    /* auto */ AscendDescendFailureMessage();

    // Address: 0x484770
    // Signature: Level::WantsSuccessActionsPerformed(int, int)
    /* auto */ WantsSuccessActionsPerformed(int, int);

    // Address: 0x473a50
    // Signature: Level::GetSerializableCompatibilityID()
    /* auto */ GetSerializableCompatibilityID();

    // Address: 0x475160
    // Signature: Level::SquareContainsNotMeObstruction(int, int, GameObj*)
    /* auto */ SquareContainsNotMeObstruction(int, int, GameObj*);

    // Address: 0x431d00
    // Signature: Level::WriteDungeonContentFromRoomRecords()
    /* auto */ WriteDungeonContentFromRoomRecords();

    // Address: 0x430ad0
    // Signature: Level::UpdateDungeonContentFromRoomRecords()
    /* auto */ UpdateDungeonContentFromRoomRecords();

    // Address: 0x474c40
    // Signature: Level::GetStaticSerializableCompatibilityID()
    /* auto */ GetStaticSerializableCompatibilityID();

    // Address: 0x4751c0
    // Signature: Level::SquareContainsNonShoveableObstruction(int, int, int)
    /* auto */ SquareContainsNonShoveableObstruction(int, int, int);

    // Address: 0x4756f0
    // Signature: Level::Draw(int, int, int, int)
    /* auto */ Draw(int, int, int, int);

    // Address: 0x485a00
    // Signature: Level::Load(_IO_FILE*)
    /* auto */ Load(_IO_FILE*);

    // Address: 0x482470
    // Signature: Level::Save(_IO_FILE*)
    /* auto */ Save(_IO_FILE*);

    // Address: 0x4756e0
    // Signature: Level::Build()
    /* auto */ Build();

    // Address: 0x548690
    // Signature: Level::slope(double, double, double, double)
    /* auto */ slope(double, double, double, double);

    // Address: 0x483b70
    // Signature: Level::AddObj(GameObj*)
    /* auto */ AddObj(GameObj*);

    // Address: 0x486da0
    // Signature: Level::Create(_IO_FILE*)
    /* auto */ Create(_IO_FILE*);

    // Address: 0x482c50
    // Signature: Level::ItemAt(int, int)
    /* auto */ ItemAt(int, int);

    // Address: 0x476970
    // Signature: Level::DrawTop(int, int, int, int)
    /* auto */ DrawTop(int, int, int, int);

    // Address: 0x4736d0
    // Signature: Level::InitNew()
    /* auto */ InitNew();

    // Address: 0x4877b0
    // Signature: Level::IsEmpty(int, int)
    /* auto */ IsEmpty(int, int);

    // Address: 0x474f20
    // Signature: Level::IsFloor(int)
    /* auto */ IsFloor(int);

    // Address: 0x5780c0
    // Signature: Level::IsFloor(int, int)
    /* auto */ IsFloor(int, int);

    // Address: 0x487700
    // Signature: Level::IsWater(int, int)
    /* auto */ IsWater(int, int);

    // Address: 0x5486c0
    // Signature: Level::invSlope(double, double, double, double)
    /* auto */ invSlope(double, double, double, double);

    // Address: 0x482b40
    // Signature: Level::ObjectAt(int, int, int)
    /* auto */ ObjectAt(int, int, int);

    // Address: 0x548460
    // Signature: Level::scanCell(int, int)
    /* auto */ scanCell(int, int);

    // Address: 0x54a2c0
    // Signature: Level::scanNE2E(int, int, int, int, double, double)
    /* auto */ scanNE2E(int, int, int, int, double, double);

    // Address: 0x548ba0
    // Signature: Level::scanNE2N(int, int, int, int, double, double)
    /* auto */ scanNE2N(int, int, int, int, double, double);

    // Address: 0x548700
    // Signature: Level::scanNW2N(int, int, int, int, double, double)
    /* auto */ scanNW2N(int, int, int, int, double, double);

    // Address: 0x549050
    // Signature: Level::scanNW2W(int, int, int, int, double, double)
    /* auto */ scanNW2W(int, int, int, int, double, double);

    // Address: 0x4777b0
    // Signature: Level::ScanRoom(int, int, int, int)
    /* auto */ ScanRoom(int, int, int, int);

    // Address: 0x54a750
    // Signature: Level::scanSE2E(int, int, int, int, double, double)
    /* auto */ scanSE2E(int, int, int, int, double, double);

    // Address: 0x549e10
    // Signature: Level::scanSE2S(int, int, int, int, double, double)
    /* auto */ scanSE2S(int, int, int, int, double, double);

    // Address: 0x549970
    // Signature: Level::scanSW2S(int, int, int, int, double, double)
    /* auto */ scanSW2S(int, int, int, int, double, double);

    // Address: 0x5494e0
    // Signature: Level::scanSW2W(int, int, int, int, double, double)
    /* auto */ scanSW2W(int, int, int, int, double, double);

    // Address: 0x487200
    // Signature: Level::SetEvent(int, std::string, std::string)
    /* auto */ SetEvent(int, std::string, std::string);

    // Address: 0x548510
    // Signature: Level::applyCell(int, int)
    /* auto */ applyCell(int, int);

    // Address: 0x47f6f0
    // Signature: Level::CanMoveTo(GameObj*, int, int, bool, bool, bool, int, int)
    /* auto */ CanMoveTo(GameObj*, int, int, bool, bool, bool, int, int);

    // Address: 0x4737f0
    // Signature: Level::CanMoveTo(GameObj*, int, int, bool, bool, bool, int, int) [clone .clone.581]
    /* auto */ CanMoveTo(GameObj*, int, int, bool, bool, bool, int, int);

    // Address: 0x477870
    // Signature: Level::GetBranch()
    /* auto */ GetBranch();

    // Address: 0x482be0
    // Signature: Level::MonsterAt(int, int)
    /* auto */ MonsterAt(int, int);

};
