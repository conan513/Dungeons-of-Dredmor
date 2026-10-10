#!/usr/bin/env python3
"""
Dungeons of Dredmor - Reverse Engineering & Symbol Extraction Toolkit
Parses ELF symbols, RTTI structures, vtables, and source translation units.
"""

import os
import sys
import json
import struct
import subprocess
import re
from collections import defaultdict

WORKSPACE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BINARY_PATH = os.path.join(WORKSPACE_DIR, "Dredmor-amd64")

def run_cmd(cmd):
    return subprocess.check_output(cmd, cwd=WORKSPACE_DIR, text=True)

def parse_symbols():
    print(f"[*] Reading symbols from {BINARY_PATH}...")
    nm_out = run_cmd(["nm", "-C", "--defined-only", BINARY_PATH])
    
    functions = {}
    variables = {}
    vtables = {}
    typeinfos = {}
    
    for line in nm_out.splitlines():
        parts = line.strip().split(" ", 2)
        if len(parts) != 3:
            continue
        try:
            addr = int(parts[0], 16)
        except ValueError:
            continue
        sym_type = parts[1]
        name = parts[2]
        
        if sym_type in ("T", "t", "W", "w"):
            functions[addr] = name
        elif sym_type in ("B", "b", "D", "d", "V", "v"):
            variables[addr] = name
            if "vtable for " in name:
                cls = name.replace("vtable for ", "").strip()
                vtables[cls] = addr
            elif "typeinfo for " in name:
                cls = name.replace("typeinfo for ", "").strip()
                typeinfos[addr] = cls
                
    print(f"    Found {len(functions)} functions, {len(variables)} variables/objects.")
    print(f"    Found {len(vtables)} vtables and {len(typeinfos)} typeinfo records.")
    return functions, variables, vtables, typeinfos

def parse_rtti_inheritance(typeinfos):
    print("[*] Reconstructing C++ RTTI class inheritance hierarchy...")
    with open(BINARY_PATH, "rb") as f:
        elf_data = f.read()

    def va_to_offset(va):
        return va - 0x400000

    inheritance = {}
    for va, cls in typeinfos.items():
        off = va_to_offset(va)
        if 0 <= off < len(elf_data) - 24:
            vptr, name_ptr = struct.unpack("<QQ", elf_data[off:off+16])
            base_va = struct.unpack("<Q", elf_data[off+16:off+24])[0]
            if base_va in typeinfos:
                inheritance[cls] = typeinfos[base_va]

    print(f"    Reconstructed {len(inheritance)} inheritance relationships.")
    return inheritance

def parse_vtables(vtables, functions):
    print("[*] Reconstructing virtual method tables (vtables)...")
    with open(BINARY_PATH, "rb") as f:
        elf_data = f.read()

    def va_to_offset(va):
        return va - 0x400000

    class_vtables = {}
    for cls, va in vtables.items():
        off = va_to_offset(va) + 16  # skip offset-to-top (8 bytes) and RTTI ptr (8 bytes)
        slots = []
        slot_idx = 0
        while 0 <= off < len(elf_data) - 8:
            fn_ptr = struct.unpack("<Q", elf_data[off:off+8])[0]
            off += 8
            if fn_ptr in functions:
                slots.append({
                    "slot": slot_idx,
                    "address": hex(fn_ptr),
                    "symbol": functions[fn_ptr]
                })
                slot_idx += 1
            else:
                break
        class_vtables[cls] = slots

    print(f"    Extracted virtual slots for {len(class_vtables)} classes.")
    return class_vtables

def group_class_methods(functions):
    print("[*] Grouping methods and members by class...")
    class_methods = defaultdict(list)
    standalone_functions = []

    pattern = re.compile(r"^([A-Za-z0-9_]+)::([A-Za-z0-9_~]+)\s*\((.*)\)")

    for addr, name in functions.items():
        m = pattern.search(name)
        if m:
            cls, method_name, params = m.groups()
            class_methods[cls].append({
                "address": hex(addr),
                "method": method_name,
                "params": params,
                "full_signature": name
            })
        else:
            standalone_functions.append({
                "address": hex(addr),
                "name": name
            })

    print(f"    Discovered {len(class_methods)} classes containing member functions.")
    return dict(class_methods), standalone_functions

def extract_source_files():
    print("[*] Extracting source translation units from binary strings and symbol tables...")
    strings_out = run_cmd(["strings", BINARY_PATH])
    src_files = set()
    for line in strings_out.splitlines():
        line = line.strip()
        if re.match(r"^[A-Za-z0-9_\-\./]+\.(cpp|c|h|hpp)$", line):
            src_files.add(os.path.basename(line))
            
    return sorted(list(src_files))

def main():
    functions, variables, vtables, typeinfos = parse_symbols()
    inheritance = parse_rtti_inheritance(typeinfos)
    class_vtables = parse_vtables(vtables, functions)
    class_methods, standalone_functions = group_class_methods(functions)
    source_files = extract_source_files()

    docs_dir = os.path.join(WORKSPACE_DIR, "docs")
    os.makedirs(docs_dir, exist_ok=True)

    report_path = os.path.join(docs_dir, "symbol_analysis.json")
    print(f"[*] Writing analysis report to {report_path}...")
    
    report_data = {
        "binary": "Dredmor-amd64",
        "total_functions": len(functions),
        "total_variables": len(variables),
        "total_classes": len(class_methods),
        "inheritance": inheritance,
        "vtables": class_vtables,
        "class_methods": class_methods,
        "source_files": source_files,
        "standalone_functions_count": len(standalone_functions)
    }

    with open(report_path, "w") as f:
        json.dump(report_data, f, indent=2)

    # Generate classes markdown summary
    md_path = os.path.join(docs_dir, "classes.md")
    print(f"[*] Generating class hierarchy documentation at {md_path}...")
    with open(md_path, "w") as f:
        f.write("# Dungeons of Dredmor - Reconstructed Class Hierarchy\n\n")
        f.write(f"Total identified classes: **{len(class_methods)}**  \n")
        f.write(f"Total identified translation units: **{len(source_files)}**\n\n")
        f.write("## Inheritance Tree\n\n")
        f.write("| Class | Base Class | Virtual Slots | Methods Count |\n")
        f.write("| :--- | :--- | :--- | :--- |\n")
        
        all_classes = sorted(set(list(class_methods.keys()) + list(inheritance.keys())))
        for cls in all_classes:
            base = inheritance.get(cls, "-")
            v_count = len(class_vtables.get(cls, []))
            m_count = len(class_methods.get(cls, []))
            f.write(f"| `{cls}` | `{base}` | {v_count} | {m_count} |\n")

    print("[+] Analysis completed successfully!")

if __name__ == "__main__":
    main()
