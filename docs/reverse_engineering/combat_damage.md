# Combat damage: first binary pass

This note records only observations verified in the original `Dredmor-amd64`
binary. It is not yet a complete reconstruction of the combat rules.

## Evidence

- `DoCombatDamage(Hittable*, Hittable*, damageStruct const&)` is present at
  `0x4f8660` and occupies `0x974` bytes according to the ELF symbol table.
- The Linux x86-64 calling convention makes the arguments `attacker` (`rdi`),
  `target` (`rsi`), and `damage` (`rdx`) at function entry.
- The function was inspected with `objdump -d -M intel -C` on the checked-in
  binary. Its control flow calls `rand`, reads attacker and target fields,
  and dispatches target damage through the virtual method at vtable offset
  `0xf8` (byte offset).

## Observed behavior; some object fields remain unnamed

The binary's `damageNames` pointer table at `0x8c5b40` and the strings it
references establish the 16 `damageStruct` channel names, in array order:

| Index | Damage type |
| ---: | --- |
| 0 | crushing |
| 1 | slashing |
| 2 | blasting |
| 3 | piercing |
| 4 | conflagratory |
| 5 | hyperborean |
| 6 | voltaic |
| 7 | toxic |
| 8 | righteous |
| 9 | necromantic |
| 10 | acidic |
| 11 | putrefying |
| 12 | transmutative |
| 13 | aethereal |
| 14 | asphyxiative |
| 15 | existential |

This mapping is corroborated by the game's display-name table at `0x8c6520`.
The first three channels are handled separately from the loop over indices
3–15 in both `DoCombat` and `DoCombatDamage`.

1. The roll conversion uses a multiply-and-shift sequence equivalent to
   producing an integer roll from 0 through 99 from `rand()`. The comparisons
   are strict (`stat > roll`), so a stat of `N` succeeds on `N` of the 100
   possible rolls.
2. `DoCombat`'s branch conditions and adjacent ticker strings identify these
   chance fields:

   | Object offset | Meaning | Evidence in the binary |
   | ---: | --- | --- |
   | attacker `+0x248` | critical chance | compared against a roll on the path that emits critical-hit outcomes |
   | target `+0x250` | dodge chance | compared after subtracting attacker `+0x25c`; successful branch emits the dodge message |
   | attacker `+0x25c` | dodge reduction | subtracted from target dodge before the roll comparison |
   | target `+0x254` | block chance | success selects “Critical hit - but the monster blocks it!” |
   | target `+0x258` | counter chance | success selects “Critical hit - but the monster counters it!” |
   | target `+0x264` | full-resistance chance | `DoFullResistance` returns false when this stat beats the roll |

   These offsets are from `Hittable`-derived objects in this x86-64 build.
   The generated headers omit member layouts, so they are not portable field
   definitions yet.
3. The control flow also establishes part of the resolution order: a successful
   dodge exits through the dodge path before damage is calculated. On the
   non-critical path, a successful counter runs the buff hooks and calls
   `DoCombat` again with attacker and target reversed. When a critical hit is
   countered, the binary emits the corresponding message and exits that path;
   when a critical hit is blocked, it resumes at the ordinary damage setup.
4. In the damage path, the function reads three initial integers from
   `damageStruct` offsets `0x0`, `0x4`, and `0x8`. It subtracts corresponding
   target fields at offsets `0xe8`, `0xec`, and `0xf0`, clamping each result
   below zero to zero.
5. It then loops over further damage entries beginning at `damageStruct+0xc`
   and target `+0xf4`, subtracting target values and accumulating positive
   results. The loop covers entries indexed 3 through 15.
6. An additional attacker field at `+0x240` contributes to the accumulated
   damage; some earlier branches double that contribution. The result is
   passed to the target's virtual `TakeDamage` method. The function also emits
   damage text, sound, and visual effects.

In `DoCombat`, the same attacker field at `+0x240` is handled before the
three primary channels. The target field at `+0x260` is consumed as an
absorption pool across the pre-channel amount and primary damage components;
remaining channel values then proceed to the later damage accumulation. This
control flow does not support the TypeScript implementation's `armor / 3`
approximation.

`DoSpellDamage` uses the parallel `damageStructF` values as fractional damage
scalers. For each of the 16 channels, the disassembly multiplies the channel's
float factor by a selected integer stat, rounds that product down, adds the
channel's integer base damage, subtracts the target's matching resistance,
and accumulates positive results. The stat comes from the target's per-stat
array when the selector is not `-1`; the fallback branch reads the caster's
per-stat array. The spell path also checks the target's full-resistance chance
at `+0x264` before doing this calculation. Exact member names for those arrays
are still unknown.

## What remains to establish

- Recover the full class layouts around the observed `Hittable` offsets from
  constructors, save/load code, and callers.
- Trace how the critical/block/counter outcomes interact when multiple rolls
  succeed, including their buff triggers and damage adjustments.
- Map the spell stat selector and fractional-scaling arrays to their XML
  attributes and the corresponding runtime stats.
- Trace `DoCombat` and callers to determine how the input damage structure is
  assembled, then trace `Player::TakeDamage` and `Monster::TakeDamage` for
  downstream handling.
- Cross-check all inferred rules against the game's XML and expansion data.

Until those steps are done, this disassembly is evidence of code paths, not a
finished combat formula or a gameplay implementation.

## Existing TypeScript combat code

`web/src/core/Combat.ts` is not a faithful implementation of the inspected
binary. It currently assumes, among other things, fixed default chances,
critical multipliers of `1.75` and `1.6`, armor divisions by `3` or `2`, a
minimum damage fallback, and a fixed `40%` block reduction. Those constants
are not established by the disassembly examined here. The binary instead
branches on runtime combat fields and builds damage from the 16 named channels.
Treat the TypeScript rules as unverified until each is independently matched
to the original implementation. The project porting rules call for a native
engine, so this file is not used as evidence for the engine's combat rules.
