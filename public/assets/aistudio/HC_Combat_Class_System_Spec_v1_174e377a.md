# Historical Conquerors — Combat Class & Counter System v1.0

## 1. Хэрэглэх зарчим
- HC001–HC180 карт бүр яг нэг `primary_class_id`-тай.
- Зөвхөн primary class-ийн лого картын баруун дээд буланд харагдана.
- `specialization_tags` нь mounted, commander, support, naval, scout зэрэг нэмэлт чадварыг хадгална; хоёр дахь class icon үүсгэхгүй.
- Class нь gameplay archetype болохоос бодит түүхэн хүний цэргийн албан ёсны ангийг нотолж буй хэрэг биш.

## 2. Тулааны class-ууд
| Class | Лого | Давуу тал | Сул тал |
|---|---|---|---|
| Танк / Хамгаалагч | `class_guardian_shield.png` | Илдчин, ассасин болон энгийн суман довтолгоог хамгаалалтаар сааруулна | Их буу, стратегичийн control |
| Их буу / Бүслэлт | `class_siege_artillery_cannon.png` | Танк/хуягт байг нэвтэлнэ | Морьт цэрэг, ассасин |
| Харваач | `class_archer_bow.png` | Ассасин, эмч/дэмжигч | Морьт цэрэг, хамгаалагч |
| Жадчин / Фаланга | `class_spear_phalanx.png` | Морьт цэрэг, large-unit tag | Илдчин, харваач |
| Морьт цэрэг | `class_cavalry_horse.png` | Их буу, харваач, стратегич | Жадчин, хамгаалагч |
| Илдчин / Дайчин | `class_swordsman_blades.png` | Жадчин, стратегич | Танк, морьт цэрэг |
| Ассасин / Туршуул | `class_assassin_dagger.png` | Эмч, их буу, стратегич | Танк, харваач |
| Эмч / Домч / Дэмжигч | `class_healer_chalice.png` | Heal, Cleanse, Shield, Rally | Ассасин, харваач |
| Стратегич / Тактикч | `class_strategist_scroll.png` | Танк/эмчийн эсрэг control/debuff | Илдчин, ассасин, морьт |

## 3. Damage formula
`final_damage = base_damage * attack_scaling * defense_resolution * class_matchup_multiplier * terrain_multiplier * (1 + capped_team_bonus_pct)`

- `class_matchup_multiplier`-ийн default нь `1.00`.
- Advantage: `1.25` (+25%); disadvantage: `0.80` (-20%); tactical minor edge: `1.15` or `0.85`.
- Нэг hit-д нэг л damage class edge хэрэглэнэ. Damage class bonus-ууд давхардахгүй.
- Strategist-ийн control ба Healer-ийн heal/shield тусдаа multiplier ашиглана.
- Terrain + synergy-ийн нийлмэл bonus-ийн одоогийн +15% cap хэвээр.
- Spear нь зөвхөн `large_unit` tag-тэй байны эсрэг нэмэлт +15% авч болно.

## 4. Card UI
- Badge anchor: `top_right`; icon size: card width-ийн ойролцоогоор 12%, 44–72 px.
- Зөвхөн өнгөөр ялгахгүй: дүрсний хэлбэр, хүрээ, detail дээр class name гаргана.
- Unity asset folder: `Assets/Addressables/UI/ClassIcons/`.

## 5. Roster distribution (v1 draft)
- Танк / Хамгаалагч: 21 карт (11.67%) — ON_TARGET
- Их буу / Бүслэлтийн зэвсэг: 11 карт (6.11%) — ON_TARGET
- Харваач / Алсын зайн: 15 карт (8.33%) — ON_TARGET
- Жадчин / Фаланга: 10 карт (5.56%) — ON_TARGET
- Морьт цэрэг / Цэнэглэгч: 44 карт (24.44%) — ON_TARGET
- Илдчин / Дайчин: 35 карт (19.44%) — ON_TARGET
- Ассасин / Туршуул: 8 карт (4.44%) — ON_TARGET
- Эмч / Домч / Дэмжигч: 10 карт (5.56%) — ON_TARGET
- Стратегич / Тактикч: 26 карт (14.44%) — ON_TARGET

Энэ нь эхний балансын baseline. Production-оос өмнө 6v6 random draft Monte Carlo, extreme class stacking, boss/PvE matchup болон progression stat scaling тест хийнэ.
