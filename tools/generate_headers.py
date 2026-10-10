#!/usr/bin/env python3
"""
Generates C++ header files from extracted symbols and vtables.
"""

import os
import json
import re

WORKSPACE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_DIR = os.path.join(WORKSPACE_DIR, "docs")
INCLUDE_DIR = os.path.join(WORKSPACE_DIR, "src", "include", "dredmor")

def sanitize_sig(sig):
    # Demangle cleanups if any
    return sig.strip()

def main():
    report_path = os.path.join(DOCS_DIR, "symbol_analysis.json")
    if not os.path.exists(report_path):
        print("[-] Please run extract_symbols.py first!")
        return

    with open(report_path, "r") as f:
        data = json.load(f)

    inheritance = data["inheritance"]
    vtables = data["vtables"]
    class_methods = data["class_methods"]

    os.makedirs(INCLUDE_DIR, exist_ok=True)
    print(f"[*] Generating C++ headers in {INCLUDE_DIR}...")

    # Set of all class names
    all_classes = sorted(set(list(class_methods.keys()) + list(inheritance.keys())))

    for cls in all_classes:
        methods = class_methods.get(cls, [])
        v_slots = vtables.get(cls, [])
        base_cls = inheritance.get(cls)

        header_path = os.path.join(INCLUDE_DIR, f"{cls}.hpp")
        with open(header_path, "w") as f:
            f.write("#pragma once\n\n")
            f.write("#include <string>\n")
            f.write("#include <vector>\n")
            f.write("#include <map>\n")
            f.write("#include <cstdio>\n\n")

            if base_cls and base_cls in all_classes:
                f.write(f'#include "{base_cls}.hpp"\n\n')

            f.write("// Forward declarations for referenced types\n")
            f.write("class GameObj;\nclass Hittable;\nclass Player;\nclass Monster;\n")
            f.write("class Item;\nclass Level;\nclass Buff;\nclass Room;\nclass ModEntry;\n\n")

            f.write(f"// Reconstructed class: {cls}\n")
            if base_cls:
                f.write(f"class {cls} : public {base_cls} {{\n")
            else:
                f.write(f"class {cls} {{\n")
            f.write("public:\n")

            # Virtual methods from vtable
            if v_slots:
                f.write("    // --- Virtual Method Table (Exact Vtable Slots) ---\n")
                seen_vmethods = set()
                for slot in v_slots:
                    idx = slot["slot"]
                    sym = slot["symbol"]
                    # If method belongs directly to this class or an override
                    f.write(f"    // Slot [{idx:2}]: {sym} (Address: {slot['address']})\n")
                f.write("\n")

            # Member methods
            f.write("    // --- Member Functions ---\n")
            destructors = []
            constructors = []
            regular_methods = []

            for m in methods:
                mname = m["method"]
                full = m["full_signature"]
                if mname.startswith("~"):
                    destructors.append(m)
                elif mname == cls:
                    constructors.append(m)
                else:
                    regular_methods.append(m)

            if constructors:
                f.write("    // Constructors\n")
                for c in constructors:
                    f.write(f"    // {c['full_signature']}  [{c['address']}]\n")
                    f.write(f"    {cls}({c['params']});\n")
                f.write("\n")

            if destructors:
                f.write("    // Destructors\n")
                for d in destructors:
                    f.write(f"    // {d['full_signature']}  [{d['address']}]\n")
                    f.write(f"    virtual ~{cls}();\n")
                f.write("\n")

            if regular_methods:
                f.write("    // Methods\n")
                for r in regular_methods:
                    f.write(f"    // Address: {r['address']}\n")
                    f.write(f"    // Signature: {r['full_signature']}\n")
                    # Try to emit a best-effort C++ declaration
                    f.write(f"    /* auto */ {r['method']}({r['params']});\n\n")

            f.write("};\n")

    print(f"[+] Successfully generated {len(all_classes)} C++ header files!")

if __name__ == "__main__":
    main()
