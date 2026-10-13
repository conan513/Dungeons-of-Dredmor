#pragma once

#include <cstddef>
#include <cstdint>

// Channel order recovered from Dredmor-amd64's damageNames table at 0x8c5b40.
enum class DamageType : std::size_t {
    Crushing = 0,
    Slashing,
    Blasting,
    Piercing,
    Conflagratory,
    Hyperborean,
    Voltaic,
    Toxic,
    Righteous,
    Necromantic,
    Acidic,
    Putrefying,
    Transmutative,
    Aethereal,
    Asphyxiative,
    Existential,
    Count
};

inline constexpr std::size_t DamageTypeCount =
    static_cast<std::size_t>(DamageType::Count);

// The original binary reads 16 consecutive 32-bit channel values at offsets
// 0x00 through 0x3c in DoCombatDamage and DoSpellDamage.
struct damageStruct {
    std::int32_t values[DamageTypeCount]{};

    constexpr std::int32_t& operator[](DamageType type) noexcept {
        return values[static_cast<std::size_t>(type)];
    }

    constexpr const std::int32_t& operator[](DamageType type) const noexcept {
        return values[static_cast<std::size_t>(type)];
    }
};

// DoSpellDamage reads the matching 16 consecutive single-precision factors.
struct damageStructF {
    float values[DamageTypeCount]{};

    constexpr float& operator[](DamageType type) noexcept {
        return values[static_cast<std::size_t>(type)];
    }

    constexpr const float& operator[](DamageType type) const noexcept {
        return values[static_cast<std::size_t>(type)];
    }
};

static_assert(sizeof(damageStruct) == 16 * sizeof(std::int32_t));
static_assert(sizeof(damageStructF) == 16 * sizeof(float));
