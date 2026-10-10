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

// Reconstructed class: XMLReadWriter
class XMLReadWriter {
public:
    // --- Virtual Method Table (Exact Vtable Slots) ---
    // Slot [ 0]: XMLReadWriter::AddProperty(Property*) (Address: 0x625330)
    // Slot [ 1]: XMLReadWriter::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&, bool) (Address: 0x624380)
    // Slot [ 2]: XMLReadWriter::WriteDocs(_IO_FILE*) (Address: 0x624280)

    // --- Member Functions ---
    // Methods
    // Address: 0x625330
    // Signature: XMLReadWriter::AddProperty(Property*)
    /* auto */ AddProperty(Property*);

    // Address: 0x624380
    // Signature: XMLReadWriter::ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&, bool)
    /* auto */ ReadFromXMLAttrs(std::map<std::string, std::string, ci_less, std::allocator<std::pair<std::string const, std::string> > >&, bool);

    // Address: 0x624280
    // Signature: XMLReadWriter::WriteDocs(_IO_FILE*)
    /* auto */ WriteDocs(_IO_FILE*);

};
