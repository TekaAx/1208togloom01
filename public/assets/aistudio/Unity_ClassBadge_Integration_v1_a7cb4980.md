# Unity integration — Class Badge

## Asset setup
Copy `Historical_Conquerors_Class_Icons_v1/*.png` into:
`Assets/Addressables/UI/ClassIcons/`

Use the `icon_asset` path from `Hero_Class_Assignment` or `combat_class` JSON.

## Card prefab
1. In the card artwork prefab, create a `ClassBadge` Image anchored to the top-right corner.
2. Set width/height to 12% of card width (clamp 44–72 px).
3. Keep a dark neutral plate behind the icon and use `badge_color_hex` for its outer ring.
4. Bind exactly one icon using `primary_class_id`; don't show secondary specialization tags as a second badge.
5. Add the localized class label to hero detail or a tooltip for accessibility.

## Suggested C# model
```csharp
[System.Serializable]
public sealed class CombatClassData
{
    public string primary_class_id;
    public string primary_class_name_mn;
    public string icon_asset;
    public string badge_color_hex;
    public string preferred_lane;
    public string[] specialization_tags;
}

public sealed class ClassBadgeView : MonoBehaviour
{
    [SerializeField] private Image iconImage;
    [SerializeField] private Image colorRing;

    public void Bind(CombatClassData data, Sprite icon, Color badgeColor)
    {
        if (data == null || icon == null)
        {
            gameObject.SetActive(false);
            return;
        }
        gameObject.SetActive(true);
        iconImage.sprite = icon;
        colorRing.color = badgeColor;
        iconImage.preserveAspect = true;
    }
}
```

## Runtime damage lookup
`multiplier = classMatchupMatrix[attacker.primary_class_id][defender.primary_class_id]`
If no explicit edge exists, use `1.00`. Apply exactly once per hit. Server resolves the multiplier; client only displays it.

## Build gate
The provided multipliers are a proposal baseline, not final production truth. Run 6v6 simulation and playtesting before enabling ranked/PvP.
