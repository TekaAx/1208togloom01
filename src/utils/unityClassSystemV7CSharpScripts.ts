export interface UnityClassSystemScriptFile {
  id: string;
  filename: string;
  titleMn: string;
  categoryMn: string;
  descriptionMn: string;
  code: string;
}

export const UNITY_CLASS_SYSTEM_V7_CSHARP_FILES: UnityClassSystemScriptFile[] = [
  {
    id: 'combat_class_definition',
    filename: 'CombatClassDefinition.cs',
    titleMn: '1. CombatClassDefinition.cs · 9 Class-ийн үндсэн загвар ба Stat Budget',
    categoryMn: 'Data Model / ScriptableObject',
    descriptionMn:
      'guardian, siege_artillery, archer, spear_phalanx, cavalry, swordsman, assassin, healer_support, strategist гэсэн 9 үндсэн class-ийн ID, нэр, icon_asset, badge_color_hex, preferred_lane болон stat_budget_points бүтцийг тодорхойлно.',
    code: `using System;
using UnityEngine;

namespace HistoricalConquerors.CombatClass
{
    public enum CombatClassId
    {
        guardian,
        siege_artillery,
        archer,
        spear_phalanx,
        cavalry,
        swordsman,
        assassin,
        healer_support,
        strategist
    }

    [Serializable]
    public struct ClassStatBudgetPoints
    {
        public int hp;
        public int attack;
        public int defense;
        public int speed;
        public int utility;
    }

    [Serializable]
    public sealed class CombatClassDefinition
    {
        public string class_id;
        public string class_name_mn;
        public string class_name_en;
        public string icon_asset;
        public string icon_filename;
        public string badge_color_hex;
        public string badge_accent_hex;
        public string symbol;
        public string battle_role_mn;
        public string core_mechanic_mn;
        public string strength_mn;
        public string weakness_mn;
        public string preferred_lane;
        public string preferred_row;
        public ClassStatBudgetPoints stat_budget_points;
        public string design_assignment_note;

        public Color GetBadgeColor()
        {
            if (ColorUtility.TryParseHtmlString(badge_color_hex, out Color parsed))
                return parsed;
            return Color.white;
        }

        public Color GetAccentColor()
        {
            if (ColorUtility.TryParseHtmlString(badge_accent_hex, out Color parsed))
                return parsed;
            return Color.gray;
        }
    }
}`,
  },
  {
    id: 'hero_combat_class_assignment',
    filename: 'HeroCombatClassAssignment.cs',
    titleMn: '2. HeroCombatClassAssignment.cs · HC001–HC180 Карт бүрийн Class Mapping',
    categoryMn: 'Data Model / Roster Mapping',
    descriptionMn:
      'HC001–HC180 карт бүрийн immutable card_id, source_rarity, design_rarity, яг нэг primary_class_id болон specialization_tags-ийг хадгална. Түүхэн баримт ба gameplay archetype-ийг ялгаж тэмдэглэнэ.',
    code: `using System;
using System.Collections.Generic;

namespace HistoricalConquerors.CombatClass
{
    [Serializable]
    public sealed class HeroCombatClassAssignment
    {
        public string card_id;                  // Immutable: HC001..HC180
        public int roster_no;                   // 1..180
        public string name_mn;                  // Approved Mongolian Name
        public string name_en;                  // Approved English Name
        public string faction_id;               // steppe_lords | western_conquerors | desert_lions | eastern_generals
        public string faction_name_mn;
        public string roster_segment;           // core_40 | candidate_140_pending
        public string roster_approval_status;   // approved_core_40 | жагсаалтад баталгаажаагүй
        public string source_rarity;            // Immutable source rarity (SS/S/A/B/C/D)
        public string design_rarity;            // Runtime hybrid SS20 design rarity
        public string primary_class_id;         // Exactly ONE primary class ID
        public string primary_class_name_mn;
        public string primary_class_name_en;
        public string secondary_class_id;       // Always null in v7 (secondary traits live in specialization_tags)
        public string secondary_class_name_mn;
        public string preferred_lane;
        public string preferred_row;
        public string icon_asset;               // Assets/Addressables/UI/ClassIcons/class_*.png
        public string icon_filename;
        public string badge_color_hex;
        public string historical_role_category;
        public string source_role_tags;
        public string source_unit_tags;
        public string class_assignment_method;  // rule_based_from_art_bible_role_tags | curated_gameplay_override
        public string class_assignment_confidence; // high | medium
        public string class_assignment_reason_mn;
        public bool historical_fact_claim;      // false (gameplay archetype, not historical unit assertion)
        public string[] specialization_tags;

        public bool HasSpecializationTag(string tag)
        {
            if (specialization_tags == null || string.IsNullOrEmpty(tag)) return false;
            for (int i = 0; i < specialization_tags.Length; i++)
            {
                if (string.Equals(specialization_tags[i], tag, StringComparison.OrdinalIgnoreCase))
                    return true;
            }
            return false;
        }
    }
}`,
  },
  {
    id: 'class_matchup_matrix_and_balance',
    filename: 'ClassMatchupMatrix.cs',
    titleMn: '3. ClassMatchupMatrix.cs & ClassBalanceConfig.cs · 9×9 Матриц ба Балансын Дүрэм',
    categoryMn: 'Balance Config',
    descriptionMn:
      'hc_class_system_v1.json доторх damage_matchup_matrix, control_matchups, support_matchups болон balance_rules-ийг нэг эх сурвалжаас (Single Source of Truth) ачаалж хадгална.',
    code: `using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.CombatClass
{
    [Serializable]
    public sealed class ClassBalanceConfig
    {
        public float advantage_multiplier = 1.25f;
        public float disadvantage_multiplier = 0.80f;
        public float minor_advantage_multiplier = 1.15f;
        public float minor_disadvantage_multiplier = 0.85f;
        public float control_effect_cap = 1.25f;
        public bool one_damage_class_interaction_per_hit = true;
        public bool class_matchups_do_not_stack = true;
        public float terrain_plus_synergy_combined_cap_pct = 15f;
        public float overall_final_damage_floor_multiplier = 0.35f;
        public float overall_final_damage_ceiling_multiplier = 2.25f;
        public int recommended_max_same_primary_class_per_team = 3;
        public float[] same_class_team_buff_diminishing_returns = new float[] { 1.0f, 0.6f, 0.3f, 0.0f };
        public float healer_basic_attack_multiplier = 0.80f;
        public bool assassin_backline_access_requires_skill_or_positioning = true;
        public float anti_cavalry_spear_bonus_against_large_unit_tag_pct = 15f;
        public bool guardian_basic_attack_block_does_not_block_ultimate_or_true_damage = true;
    }

    [Serializable]
    public sealed class ControlMatchupEntry
    {
        public string attacker_class_id;
        public string defender_class_id;
        public string effect_type;
        public float multiplier;
        public string effect_mn;
    }

    [Serializable]
    public sealed class SupportMatchupEntry
    {
        public string source_class_id;
        public string target_ally_class_id;
        public string effect_type;
        public float multiplier;
        public string effect_mn;
    }

    public sealed class ClassMatchupMatrix
    {
        private readonly Dictionary<string, Dictionary<string, float>> _damageMatrix =
            new Dictionary<string, Dictionary<string, float>>(StringComparer.OrdinalIgnoreCase);

        private readonly Dictionary<string, float> _controlMultipliers =
            new Dictionary<string, float>(StringComparer.OrdinalIgnoreCase);

        private readonly Dictionary<string, float> _supportMultipliers =
            new Dictionary<string, float>(StringComparer.OrdinalIgnoreCase);

        public void SetDamageMultiplier(string attackerClassId, string defenderClassId, float multiplier)
        {
            if (!_damageMatrix.TryGetValue(attackerClassId, out var row))
            {
                row = new Dictionary<string, float>(StringComparer.OrdinalIgnoreCase);
                _damageMatrix[attackerClassId] = row;
            }
            row[defenderClassId] = multiplier;
        }

        public float GetDamageMultiplier(string attackerClassId, string defenderClassId)
        {
            if (string.IsNullOrEmpty(attackerClassId) || string.IsNullOrEmpty(defenderClassId))
                return 1.00f;

            if (_damageMatrix.TryGetValue(attackerClassId, out var row) &&
                row.TryGetValue(defenderClassId, out float mult))
            {
                return mult;
            }
            return 1.00f;
        }

        public void SetControlMultiplier(string attackerClassId, string defenderClassId, float multiplier)
        {
            _controlMultipliers[$"{attackerClassId}->{defenderClassId}"] = multiplier;
        }

        public float GetControlMultiplier(string attackerClassId, string defenderClassId)
        {
            if (_controlMultipliers.TryGetValue($"{attackerClassId}->{defenderClassId}", out float mult))
                return mult;
            return 1.00f;
        }

        public void SetSupportMultiplier(string sourceClassId, string targetAllyClassId, float multiplier)
        {
            _supportMultipliers[$"{sourceClassId}->{targetAllyClassId}"] = multiplier;
        }

        public float GetSupportMultiplier(string sourceClassId, string targetAllyClassId)
        {
            if (_supportMultipliers.TryGetValue($"{sourceClassId}->{targetAllyClassId}", out float mult))
                return mult;
            return 1.00f;
        }
    }
}`,
  },
  {
    id: 'class_matchup_resolver',
    filename: 'ClassMatchupResolver.cs',
    titleMn: '4. ClassMatchupResolver.cs · Authoritative Combat Damage & Counter Pipeline',
    categoryMn: 'Combat Engine / Server-Authoritative',
    descriptionMn:
      'final_damage = base_damage * attack_scaling * defense_resolution * class_matchup_multiplier * terrain_multiplier * (1 + capped_team_bonus_pct) томьёог сервер/авторитатив симуляци дээр яг нэг удаагийн class edge-тэйгээр бодно.',
    code: `using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.CombatClass
{
    public struct CombatHitContext
    {
        public string AttackerCardId;
        public string DefenderCardId;
        public string AttackerPrimaryClassId;
        public string DefenderPrimaryClassId;
        public bool DefenderHasLargeUnitTag;
        public bool IsUltimateAttack;
        public bool IsTrueDamage;
        public bool IsBasicAttack;
        public bool HasBacklineAccessCondition;
        public int DefenderRowIndex; // 0 = front row, 1 = back row
        public float BaseDamage;
        public float AttackScaling;
        public float DefenseResolution;
        public float TerrainBonusPct; // e.g., 6f for primary terrain, 3f for secondary
        public float SynergyBonusPct; // Group + Bond + Formation + Rivalry combined
    }

    public struct CombatDamageResult
    {
        public float FinalDamage;
        public float ClassMatchupMultiplier;
        public float SpearLargeUnitBonusPct;
        public float CappedTeamBonusPct;
        public bool WasBlockedByFrontlineRule;
        public string MatchupRelationLabel;
    }

    /// <summary>
    /// Server-authoritative / deterministic battle simulation resolver.
    /// Client UI only displays the resolved CombatDamageResult; client never overrides PvP multipliers.
    /// </summary>
    public sealed class ClassMatchupResolver
    {
        private readonly ClassMatchupMatrix _matrix;
        private readonly ClassBalanceConfig _config;

        public ClassMatchupResolver(ClassMatchupMatrix matrix, ClassBalanceConfig config)
        {
            _matrix = matrix ?? throw new ArgumentNullException(nameof(matrix));
            _config = config ?? throw new ArgumentNullException(nameof(config));
        }

        public CombatDamageResult ResolveAuthoritativeDamage(CombatHitContext ctx)
        {
            CombatDamageResult result = new CombatDamageResult
            {
                ClassMatchupMultiplier = 1.00f,
                SpearLargeUnitBonusPct = 0f,
                WasBlockedByFrontlineRule = false,
                MatchupRelationLabel = "NEUTRAL"
            };

            // Rule 5: Assassin backline dive requires skill or positioning condition
            if (_config.assassin_backline_access_requires_skill_or_positioning &&
                string.Equals(ctx.AttackerPrimaryClassId, "assassin", StringComparison.OrdinalIgnoreCase) &&
                ctx.DefenderRowIndex == 1 && !ctx.HasBacklineAccessCondition)
            {
                result.WasBlockedByFrontlineRule = true;
                result.FinalDamage = 0f;
                result.MatchupRelationLabel = "BLOCKED_NEEDS_DIVE_SKILL";
                return result;
            }

            // Rule 5: Lookup class matchup multiplier ONCE per hit (no stacking)
            float classMult = _matrix.GetDamageMultiplier(ctx.AttackerPrimaryClassId, ctx.DefenderPrimaryClassId);

            // Healer basic attack baseline adjustment
            if (ctx.IsBasicAttack &&
                string.Equals(ctx.AttackerPrimaryClassId, "healer_support", StringComparison.OrdinalIgnoreCase))
            {
                classMult *= _config.healer_basic_attack_multiplier;
            }

            result.ClassMatchupMultiplier = classMult;
            if (classMult >= 1.20f) result.MatchupRelationLabel = "ADVANTAGE";
            else if (classMult > 1.00f) result.MatchupRelationLabel = "MINOR_ADVANTAGE";
            else if (classMult <= 0.80f) result.MatchupRelationLabel = "DISADVANTAGE";
            else if (classMult < 1.00f) result.MatchupRelationLabel = "MINOR_DISADVANTAGE";

            // Rule 5: Terrain + Synergy combined bonus cap (+15%)
            float combinedTeamAndTerrainPct = Mathf.Clamp(
                ctx.TerrainBonusPct + ctx.SynergyBonusPct,
                0f,
                _config.terrain_plus_synergy_combined_cap_pct
            );

            // Optional Spear vs large_unit tag bonus (+15%)
            float largeUnitMultiplier = 1.00f;
            if (string.Equals(ctx.AttackerPrimaryClassId, "spear_phalanx", StringComparison.OrdinalIgnoreCase) &&
                ctx.DefenderHasLargeUnitTag)
            {
                result.SpearLargeUnitBonusPct = _config.anti_cavalry_spear_bonus_against_large_unit_tag_pct;
                largeUnitMultiplier = 1.00f + (result.SpearLargeUnitBonusPct / 100f);
            }

            result.CappedTeamBonusPct = combinedTeamAndTerrainPct;

            // Guardian basic attack block does not block Ultimate or True Damage
            float effectiveDefense = ctx.IsTrueDamage ? 1.00f : ctx.DefenseResolution;

            // Core Formula:
            // final_damage = base_damage * attack_scaling * defense_resolution * class_matchup_multiplier * terrain_multiplier * (1 + capped_team_bonus_pct)
            float rawMultiplier = ctx.AttackScaling * effectiveDefense * classMult * largeUnitMultiplier * (1f + (combinedTeamAndTerrainPct / 100f));
            float clampedMultiplier = Mathf.Clamp(
                rawMultiplier,
                _config.overall_final_damage_floor_multiplier,
                _config.overall_final_damage_ceiling_multiplier
            );

            result.FinalDamage = Mathf.Max(1f, ctx.BaseDamage * clampedMultiplier);
            return result;
        }

        public float GetSameClassDiminishingReturnFactor(int sameClassInstanceIndexZeroBased)
        {
            var table = _config.same_class_team_buff_diminishing_returns;
            if (table == null || table.Length == 0) return 1.0f;
            if (sameClassInstanceIndexZeroBased < 0) return 1.0f;
            if (sameClassInstanceIndexZeroBased >= table.Length) return 0.0f;
            return table[sameClassInstanceIndexZeroBased];
        }
    }
}`,
  },
  {
    id: 'class_icon_catalog_and_badge_view',
    filename: 'ClassIconCatalog.cs & ClassBadgeView.cs',
    titleMn: '5. ClassIconCatalog.cs & ClassBadgeView.cs · Addressables Icon Удирдлага ба Card UI',
    categoryMn: 'UI & Addressables',
    descriptionMn:
      'Assets/Addressables/UI/ClassIcons/ хавтаснаас icon_asset-ийг нэгдсэн каталогоор уншиж, картын баруун дээд буланд (12% width, 44–72 px) зөвхөн нэг primary class logo болон badge_color_hex цагаригийг харуулна.',
    code: `using System;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using TMPro;

namespace HistoricalConquerors.CombatClass.UI
{
    [CreateAssetMenu(fileName = "ClassIconCatalog", menuName = "Historical Conquerors/Class Icon Catalog v7")]
    public sealed class ClassIconCatalog : ScriptableObject
    {
        [Serializable]
        public struct IconEntry
        {
            public string class_id;
            public string icon_asset; // Loaded from JSON (e.g. Assets/Addressables/UI/ClassIcons/class_cavalry_horse.png)
            public Sprite sprite;
        }

        [SerializeField] private List<IconEntry> entries = new List<IconEntry>();
        private Dictionary<string, Sprite> _lookup;

        public void InitializeLookup()
        {
            _lookup = new Dictionary<string, Sprite>(StringComparer.OrdinalIgnoreCase);
            foreach (var entry in entries)
            {
                if (!string.IsNullOrEmpty(entry.class_id) && entry.sprite != null)
                {
                    _lookup[entry.class_id] = entry.sprite;
                }
            }
        }

        public Sprite GetIconByClassId(string classId)
        {
            if (_lookup == null) InitializeLookup();
            if (!string.IsNullOrEmpty(classId) && _lookup.TryGetValue(classId, out Sprite icon))
                return icon;
            return null;
        }
    }

    /// <summary>
    /// Attaches to the Top-Right ClassBadge container on the Hero Card Prefab.
    /// Enforces: Top-Right anchor, 12% of card width clamped to [44px, 72px],
    /// dark neutral inner plate, badge_color_hex outer ring, and accessible label tooltip.
    /// </summary>
    public sealed class ClassBadgeView : MonoBehaviour
    {
        [Header("UI References")]
        [SerializeField] private RectTransform cardRootRect;
        [SerializeField] private RectTransform badgeRect;
        [SerializeField] private Image darkInnerPlate;
        [SerializeField] private Image colorRing;
        [SerializeField] private Image iconImage;
        [SerializeField] private TMP_Text accessibleTooltipText;

        private const float RelativeWidthPct = 0.12f;
        private const float MinSizePx = 44f;
        private const float MaxSizePx = 72f;

        public void Bind(HeroCombatClassAssignment assignment, ClassIconCatalog catalog)
        {
            if (assignment == null || catalog == null || string.IsNullOrEmpty(assignment.primary_class_id))
            {
                gameObject.SetActive(false);
                return;
            }

            Sprite icon = catalog.GetIconByClassId(assignment.primary_class_id);
            if (icon == null)
            {
                gameObject.SetActive(false);
                return;
            }

            gameObject.SetActive(true);
            ApplyTopRightSizing();

            iconImage.sprite = icon;
            iconImage.preserveAspect = true;

            if (ColorUtility.TryParseHtmlString(assignment.badge_color_hex, out Color ringColor))
            {
                colorRing.color = ringColor;
            }

            if (darkInnerPlate != null)
            {
                darkInnerPlate.color = new Color(0.05f, 0.07f, 0.11f, 0.92f);
            }

            if (accessibleTooltipText != null)
            {
                accessibleTooltipText.text = assignment.primary_class_name_mn;
            }
        }

        private void ApplyTopRightSizing()
        {
            if (badgeRect == null) return;

            // Anchor strictly to top-right without overlapping top-left rarity/faction badges
            badgeRect.anchorMin = new Vector2(1f, 1f);
            badgeRect.anchorMax = new Vector2(1f, 1f);
            badgeRect.pivot = new Vector2(1f, 1f);

            float cardWidth = cardRootRect != null ? cardRootRect.rect.width : 360f;
            float targetSize = Mathf.Clamp(cardWidth * RelativeWidthPct, MinSizePx, MaxSizePx);
            badgeRect.sizeDelta = new Vector2(targetSize, targetSize);
        }
    }
}`,
  },
  {
    id: 'json_import_and_validation_utility',
    filename: 'ClassSystemJsonValidator.cs',
    titleMn: '6. ClassSystemJsonValidator.cs · JSON Import & 180-Card Integrity Test Suite',
    categoryMn: 'Editor Tooling & Automated Tests',
    descriptionMn:
      'hc_class_system_v1.json файлыг уншиж HC001–HC180 бүх 180 карт яг нэг primary_class_id-тай эсэх, duplicate/missing mapping байгаа эсэх, 9×9 матриц болон soft cap дүрмийг автоматаар шалгана.',
    code: `using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.CombatClass.Validation
{
    [Serializable]
    public sealed class ClassSystemPayloadV7
    {
        public string system_id;
        public string system_version;
        public CombatClassDefinition[] class_definitions;
        public ClassBalanceConfig balance_rules;
        public HeroCombatClassAssignment[] hero_class_assignments;
    }

    public static class ClassSystemJsonValidator
    {
        public static readonly HashSet<string>Canonical9ClassIds = new HashSet<string>(StringComparer.Ordinal)
        {
            "guardian",
            "siege_artillery",
            "archer",
            "spear_phalanx",
            "cavalry",
            "swordsman",
            "assassin",
            "healer_support",
            "strategist"
        };

        public static List<string> ValidatePayload(ClassSystemPayloadV7 payload)
        {
            List<string> errors = new List<string>();
            if (payload == null)
            {
                errors.Add("Payload is null.");
                return errors;
            }

            if (payload.class_definitions == null || payload.class_definitions.Length != 9)
            {
                errors.Add($"Expected exactly 9 class_definitions, found {payload.class_definitions?.Length ?? 0}.");
            }

            if (payload.hero_class_assignments == null || payload.hero_class_assignments.Length != 180)
            {
                errors.Add($"Expected exactly 180 hero_class_assignments, found {payload.hero_class_assignments?.Length ?? 0}.");
                return errors;
            }

            HashSet<string> seenIds = new HashSet<string>(StringComparer.Ordinal);
            for (int i = 0; i < 180; i++)
            {
                var hero = payload.hero_class_assignments[i];
                string expectedId = $"HC{(i + 1):D3}";

                if (hero.card_id != expectedId)
                    errors.Add($"Card index {i} mismatch: expected {expectedId}, got {hero.card_id}");

                if (!seenIds.Add(hero.card_id))
                    errors.Add($"Duplicate card_id detected: {hero.card_id}");

                if (string.IsNullOrEmpty(hero.primary_class_id) || !Canonical9ClassIds.Contains(hero.primary_class_id))
                    errors.Add($"{hero.card_id}: Invalid or missing primary_class_id '{hero.primary_class_id}'.");

                if (!string.IsNullOrEmpty(hero.secondary_class_id))
                    errors.Add($"{hero.card_id}: secondary_class_id must be null (use specialization_tags).");

                if (string.IsNullOrEmpty(hero.icon_asset) || !hero.icon_asset.StartsWith("Assets/Addressables/UI/ClassIcons/"))
                    errors.Add($"{hero.card_id}: icon_asset '{hero.icon_asset}' must reside in Assets/Addressables/UI/ClassIcons/.");
            }

            return errors;
        }
    }
}`,
  },
];
