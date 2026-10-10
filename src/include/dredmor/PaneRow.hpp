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

// Reconstructed class: PaneRow
class PaneRow {
public:
    // --- Member Functions ---
    // Destructors
    // PaneRow::~PaneRow()  [0x638c60]
    virtual ~PaneRow();

    // Methods
    // Address: 0x638cb0
    // Signature: PaneRow::SetPosition(int, int)
    /* auto */ SetPosition(int, int);

    // Address: 0x638d50
    // Signature: PaneRow::InjectMousePosition(int, int)
    /* auto */ InjectMousePosition(int, int);

    // Address: 0x638d10
    // Signature: PaneRow::Height()
    /* auto */ Height();

    // Address: 0x638cc0
    // Signature: PaneRow::Render(int, int)
    /* auto */ Render(int, int);

    // Address: 0x63b610
    // Signature: PaneRow::AddCell(CollectionsCell*)
    /* auto */ AddCell(CollectionsCell*);

};
