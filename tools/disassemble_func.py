#!/usr/bin/env python3
"""
Interactive Function Disassembler for Dredmor-amd64
Disassembles any function by name or virtual address using objdump.
"""

import sys
import subprocess
import os
import re

WORKSPACE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BINARY_PATH = os.path.join(WORKSPACE_DIR, "Dredmor-amd64")

def find_function(query):
    # Lookup in nm
    out = subprocess.check_output(["nm", "-C", "--defined-only", BINARY_PATH], text=True)
    matches = []
    for line in out.splitlines():
        parts = line.strip().split(" ", 2)
        if len(parts) == 3 and parts[1] in ("T", "t", "W", "w"):
            addr, sym_type, name = parts
            if query.lower() in name.lower() or query.lower() in addr.lower():
                matches.append((int(addr, 16), name))
    return matches

def disassemble_range(start_addr, stop_addr=None):
    cmd = [
        "objdump",
        "-d",
        "-M", "intel",
        "-C",
        f"--start-address={hex(start_addr)}",
        BINARY_PATH
    ]
    if stop_addr:
        cmd.insert(-1, f"--stop-address={hex(stop_addr)}")
        
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    out, _ = proc.communicate()
    return out

def main():
    if len(sys.argv) < 2:
        print("Usage: python3 disassemble_func.py <function_name_or_address> [max_lines]")
        print("Example: python3 disassemble_func.py 'Player::TakeDamage'")
        sys.exit(1)

    query = sys.argv[1]
    max_lines = int(sys.argv[2]) if len(sys.argv) > 2 else 100

    matches = find_function(query)
    if not matches:
        print(f"[-] No functions found matching: {query}")
        sys.exit(1)

    print(f"[*] Found {len(matches)} matching function(s):")
    for i, (addr, name) in enumerate(matches[:5]):
        print(f"  [{i}] {hex(addr)}: {name}")

    # Disassemble the first match
    target_addr, target_name = matches[0]
    print(f"\n[*] Disassembling: {target_name} at {hex(target_addr)}...")
    disasm = disassemble_range(target_addr, target_addr + 0x500)
    
    lines = disasm.splitlines()
    for line in lines[:max_lines]:
        print(line)
        
    if len(lines) > max_lines:
        print(f"... ({len(lines) - max_lines} more lines)")

if __name__ == "__main__":
    main()
