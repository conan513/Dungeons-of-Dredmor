#!/usr/bin/env python3
"""
Dungeons of Dredmor - XML Game Database to JSON Converter
Extracts and normalizes all item, monster, spell, skill, and craft databases
for Web / Godot engine reimplementations.
"""

import os
import json
import xml.etree.ElementTree as ET

WORKSPACE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUT_DIR = os.path.join(WORKSPACE_DIR, "data", "json")

def parse_xml_safely(file_path):
    if not os.path.exists(file_path):
        return None
    try:
        tree = ET.parse(file_path)
        return tree.getroot()
    except Exception as e:
        print(f"[-] Error parsing {file_path}: {e}")
        return None

def elem_to_dict(elem):
    d = dict(elem.attrib)
    text = elem.text.strip() if elem.text and elem.text.strip() else None
    if text:
        d["_text"] = text
    children = list(elem)
    if children:
        child_dict = {}
        for c in children:
            c_tag = c.tag
            c_data = elem_to_dict(c)
            if c_tag not in child_dict:
                child_dict[c_tag] = []
            child_dict[c_tag].append(c_data)
        d.update(child_dict)
    return d

def convert_db(relative_path, root_tag, item_tag):
    full_path = os.path.join(WORKSPACE_DIR, relative_path)
    root = parse_xml_safely(full_path)
    if root is None:
        return []

    items = []
    for item in root.findall(item_tag):
        items.append(elem_to_dict(item))
    return items

def convert_tweaks():
    tweak_path = os.path.join(WORKSPACE_DIR, "game", "tweakDB.xml")
    root = parse_xml_safely(tweak_path)
    if root is None:
        return {}
    tweaks = {}
    for elem in root.findall("tweak"):
        name = elem.get("name")
        if not name:
            continue
        if "ival" in elem.attrib:
            tweaks[name] = int(elem.get("ival"))
        elif "fval" in elem.attrib:
            tweaks[name] = float(elem.get("fval"))
        elif "sval" in elem.attrib:
            tweaks[name] = elem.get("sval")
    return tweaks

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    print(f"[*] Converting XML game databases to JSON in {OUTPUT_DIR}...")

    # 1. Tweaks / Constants
    tweaks = convert_tweaks()
    with open(os.path.join(OUTPUT_DIR, "tweaks.json"), "w") as f:
        json.dump(tweaks, f, indent=2)
    print(f"    Saved {len(tweaks)} engine tweaks/constants.")

    # 2. Database paths to process
    db_configs = [
        ("items", [("game/itemDB.xml", "itemDB", "item"),
                   ("expansion/game/itemDB.xml", "itemDB", "item"),
                   ("expansion2/game/itemDB.xml", "itemDB", "item"),
                   ("expansion3/game/itemDB.xml", "itemDB", "item")]),
        ("monsters", [("game/monDB.xml", "monDB", "monster"),
                      ("expansion/game/monDB.xml", "monDB", "monster"),
                      ("expansion2/game/monDB.xml", "monDB", "monster"),
                      ("expansion3/game/monDB.xml", "monDB", "monster")]),
        ("spells", [("game/spellDB.xml", "spellDB", "spell"),
                    ("expansion/game/spellDB.xml", "spellDB", "spell"),
                    ("expansion2/game/spellDB.xml", "spellDB", "spell"),
                    ("expansion3/game/spellDB.xml", "spellDB", "spell")]),
        ("skills", [("game/skillDB.xml", "skillDB", "skill"),
                    ("expansion/game/skillDB.xml", "skillDB", "skill"),
                    ("expansion2/game/skillDB.xml", "skillDB", "skill"),
                    ("expansion3/game/skillDB.xml", "skillDB", "skill")]),
        ("crafts", [("game/craftDB.xml", "craftDB", "craft"),
                    ("expansion/game/craftDB.xml", "craftDB", "craft"),
                    ("expansion2/game/craftDB.xml", "craftDB", "craft"),
                    ("expansion3/game/craftDB.xml", "craftDB", "craft")]),
    ]

    for db_name, file_list in db_configs:
        aggregated = []
        for rel_path, root_tag, item_tag in file_list:
            data = convert_db(rel_path, root_tag, item_tag)
            aggregated.extend(data)
        out_file = os.path.join(OUTPUT_DIR, f"{db_name}.json")
        with open(out_file, "w") as f:
            json.dump(aggregated, f, indent=2)
        print(f"    Saved {len(aggregated)} entries to {db_name}.json")

    print("[+] All game databases converted successfully!")

if __name__ == "__main__":
    main()
