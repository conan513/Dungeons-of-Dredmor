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

// Reconstructed class: MapSearchNode
class MapSearchNode {
public:
    // --- Member Functions ---
    // Methods
    // Address: 0x44cef0
    // Signature: MapSearchNode::IsSameState(MapSearchNode&)
    /* auto */ IsSameState(MapSearchNode&);

    // Address: 0x44d370
    // Signature: MapSearchNode::GetSuccessors(AStarSearch<MapSearchNode>*, MapSearchNode*)
    /* auto */ GetSuccessors(AStarSearch<MapSearchNode>*, MapSearchNode*);

    // Address: 0x44cf00
    // Signature: MapSearchNode::PrintNodeInfo()
    /* auto */ PrintNodeInfo();

    // Address: 0x44cf10
    // Signature: MapSearchNode::GoalDistanceEstimate(MapSearchNode&)
    /* auto */ GoalDistanceEstimate(MapSearchNode&);

    // Address: 0x44cf20
    // Signature: MapSearchNode::IsGoal(MapSearchNode&)
    /* auto */ IsGoal(MapSearchNode&);

    // Address: 0x44cf30
    // Signature: MapSearchNode::GetCost(MapSearchNode&)
    /* auto */ GetCost(MapSearchNode&);

};
