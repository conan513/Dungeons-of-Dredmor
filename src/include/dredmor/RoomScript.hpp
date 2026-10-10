#pragma once

#include <string>
#include <vector>
#include <map>
#include <cstdio>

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

// Reconstructed class: RoomScript
class RoomScript {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x623e10
    // Signature: RoomScript::AddCondition(RoomCondition*)
    /* auto */ AddCondition(RoomCondition*);

    // Address: 0x623eb0
    // Signature: RoomScript::AddFailureAction(RoomAction*)
    /* auto */ AddFailureAction(RoomAction*);

    // Address: 0x623e60
    // Signature: RoomScript::AddSuccessAction(RoomAction*)
    /* auto */ AddSuccessAction(RoomAction*);

    // Address: 0x623dd0
    // Signature: RoomScript::GetSuccessRepeatCount()
    /* auto */ GetSuccessRepeatCount();

    // Address: 0x623dc0
    // Signature: RoomScript::SetSuccessRepeatCount(int)
    /* auto */ SetSuccessRepeatCount(int);

    // Address: 0x623c80
    // Signature: RoomScript::AllConditionsPositiveIn(int)
    /* auto */ AllConditionsPositiveIn(int);

    // Address: 0x623d60
    // Signature: RoomScript::PerformFailureActionsIn(int)
    /* auto */ PerformFailureActionsIn(int);

    // Address: 0x623d00
    // Signature: RoomScript::PerformSuccessActionsIn(int)
    /* auto */ PerformSuccessActionsIn(int);

};
