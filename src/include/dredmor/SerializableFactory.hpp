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

// Reconstructed class: SerializableFactory
class SerializableFactory {
public:
    // --- Member Functions ---
    // Constructors
    // SerializableFactory::SerializableFactory()  [0x57e9b0]
    SerializableFactory();

    // Methods
    // Address: 0x57e9d0
    // Signature: SerializableFactory::p()
    /* auto */ p();

    // Address: 0x57ea90
    // Signature: SerializableFactory::Create(int, _IO_FILE*)
    /* auto */ Create(int, _IO_FILE*);

    // Address: 0x57ea20
    // Signature: SerializableFactory::Create(char*, _IO_FILE*)
    /* auto */ Create(char*, _IO_FILE*);

};
