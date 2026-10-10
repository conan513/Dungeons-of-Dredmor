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

// Reconstructed class: ButtonWidget
class ButtonWidget {
public:
    // --- Member Functions ---
    // Constructors
    // ButtonWidget::ButtonWidget(std::string, int, int, void (*)(), bool, bool)  [0x528710]
    ButtonWidget(std::string, int, int, void (*)(), bool, bool);

    // Destructors
    // ButtonWidget::~ButtonWidget()  [0x4ed220]
    virtual ~ButtonWidget();

    // Methods
    // Address: 0x520a50
    // Signature: ButtonWidget::injectMouseUp(int, int)
    /* auto */ injectMouseUp(int, int);

    // Address: 0x5209f0
    // Signature: ButtonWidget::injectMouseDown(int, int)
    /* auto */ injectMouseDown(int, int);

    // Address: 0x520920
    // Signature: ButtonWidget::injectMouseMove(int, int)
    /* auto */ injectMouseMove(int, int);

    // Address: 0x520ac0
    // Signature: ButtonWidget::enable()
    /* auto */ enable();

    // Address: 0x520900
    // Signature: ButtonWidget::render()
    /* auto */ render();

    // Address: 0x520ae0
    // Signature: ButtonWidget::disable()
    /* auto */ disable();

};
