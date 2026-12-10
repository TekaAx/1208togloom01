using System;
using UnityEngine;
using UnityEngine.UI;
using TMPro;

namespace HistoricalConquerors.UI.Lobby
{
    public enum LobbyTab
    {
        Heroes = 0,
        Inventory = 1,
        BattleCampaign = 2,
        Summon = 3,
        Clan = 4
    }

    public enum SummonChestId
    {
        AyaniiBogts = 1,        // 1. Аяны богц (Free / AdMob)
        DainiiOlz = 2,          // 2. Дайны олз (PvP Tokens)
        UrgiinAvdar = 3,        // 3. Ургийн авдар (Clan / Gold)
        KhaaniiSan = 4,         // 4. Хааны сан (300 / 2700 Gem + 80 Pity + Wishlist)
        IkhKhaaniiDuudlaga = 5, // 5. Их Хааны дуудлага (500 / 4500 Gem Limited SS)
        DarkhniiSan = 6         // 6. Дархны сан (Items, Mounts, Sulde)
    }

    /// <summary>
    /// Controls Main Lobby navigation (5 bottom tabs + side quick-access panels + 8h AFK chest)
    /// and the 6-Chest Gacha Summon UI with double-tap protection and loading states.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MainLobbyAndSummonUIController : MonoBehaviour
    {
        [Header("Top Player Header")]
        [SerializeField] private TextMeshProUGUI txtPlayerLevel;
        [SerializeField] private TextMeshProUGUI txtCombatPower;
        [SerializeField] private TextMeshProUGUI txtGoldAmount;
        [SerializeField] private TextMeshProUGUI txtGemAmount;

        [Header("Bottom 5-Tab Navigation")]
        [SerializeField] private Button btnHeroes;
        [SerializeField] private Button btnInventory;
        [SerializeField] private Button btnBattleCampaign;
        [SerializeField] private Button btnSummon;
        [SerializeField] private Button btnClan;

        [Header("Side Quick Buttons & AFK Chest")]
        [SerializeField] private Button btnQuest;
        [SerializeField] private Button btnEvents;
        [SerializeField] private Button btnMail;
        [SerializeField] private Button btnLeaderboard;
        [SerializeField] private Button btnAfkChest;
        [SerializeField] private TextMeshProUGUI txtAfkTimer;

        [Header("Screen Panels")]
        [SerializeField] private GameObject panelLobbyHome;
        [SerializeField] private GameObject panelSummonScreen;
        [SerializeField] private GameObject panelLoadingOverlay;

        [Header("6-Chest Summon Controls")]
        [SerializeField] private TextMeshProUGUI txtSelectedChestTitle;
        [SerializeField] private TextMeshProUGUI txtPityProgress;
        [SerializeField] private Slider sliderPityProgress;
        [SerializeField] private Button btnSummon1x;
        [SerializeField] private Button btnSummon10x;
        [SerializeField] private TextMeshProUGUI txtSummon1xCost;
        [SerializeField] private TextMeshProUGUI txtSummon10xCost;
        [SerializeField] private Button btnOpenWishlist;

        // State & Double-Tap Guard
        private LobbyTab _currentTab = LobbyTab.BattleCampaign;
        private SummonChestId _selectedChest = SummonChestId.KhaaniiSan;
        private bool _isRequestInFlight = false;

        public event Action<LobbyTab> OnTabChanged;
        public event Action<SummonChestId, bool> OnSummonRequested; // (chestId, isTenPull)
        public event Action OnAfkChestClaimRequested;
        public event Action OnWishlistOpenRequested;

        private void Awake()
        {
            RegisterButtonListeners();
        }

        private void OnDestroy()
        {
            UnregisterButtonListeners();
        }

        private void RegisterButtonListeners()
        {
            if (btnHeroes != null) btnHeroes.onClick.AddListener(() => SelectLobbyTab(LobbyTab.Heroes));
            if (btnInventory != null) btnInventory.onClick.AddListener(() => SelectLobbyTab(LobbyTab.Inventory));
            if (btnBattleCampaign != null) btnBattleCampaign.onClick.AddListener(() => SelectLobbyTab(LobbyTab.BattleCampaign));
            if (btnSummon != null) btnSummon.onClick.AddListener(() => SelectLobbyTab(LobbyTab.Summon));
            if (btnClan != null) btnClan.onClick.AddListener(() => SelectLobbyTab(LobbyTab.Clan));

            if (btnAfkChest != null) btnAfkChest.onClick.AddListener(HandleAfkChestClicked);
            if (btnSummon1x != null) btnSummon1x.onClick.AddListener(() => HandleSummonClicked(false));
            if (btnSummon10x != null) btnSummon10x.onClick.AddListener(() => HandleSummonClicked(true));
            if (btnOpenWishlist != null) btnOpenWishlist.onClick.AddListener(() => OnWishlistOpenRequested?.Invoke());
        }

        private void UnregisterButtonListeners()
        {
            if (btnHeroes != null) btnHeroes.onClick.RemoveAllListeners();
            if (btnInventory != null) btnInventory.onClick.RemoveAllListeners();
            if (btnBattleCampaign != null) btnBattleCampaign.onClick.RemoveAllListeners();
            if (btnSummon != null) btnSummon.onClick.RemoveAllListeners();
            if (btnClan != null) btnClan.onClick.RemoveAllListeners();

            if (btnAfkChest != null) btnAfkChest.onClick.RemoveAllListeners();
            if (btnSummon1x != null) btnSummon1x.onClick.RemoveAllListeners();
            if (btnSummon10x != null) btnSummon10x.onClick.RemoveAllListeners();
            if (btnOpenWishlist != null) btnOpenWishlist.onClick.RemoveAllListeners();
        }

        public void SelectLobbyTab(LobbyTab targetTab)
        {
            if (_isRequestInFlight) return;

            _currentTab = targetTab;
            if (panelLobbyHome != null) panelLobbyHome.SetActive(targetTab == LobbyTab.BattleCampaign);
            if (panelSummonScreen != null) panelSummonScreen.SetActive(targetTab == LobbyTab.Summon);

            OnTabChanged?.Invoke(targetTab);
        }

        public void SelectChest(SummonChestId chestId, int currentPity, int maxPity = 80)
        {
            _selectedChest = chestId;
            if (txtSelectedChestTitle != null)
            {
                txtSelectedChestTitle.text = GetChestDisplayNameMn(chestId);
            }

            if (txtPityProgress != null && sliderPityProgress != null)
            {
                int safeMax = Mathf.Max(1, maxPity);
                int clampedPity = Mathf.Clamp(currentPity, 0, safeMax);
                txtPityProgress.text = $"SS Баталгаа: {clampedPity}/{safeMax}";
                sliderPityProgress.maxValue = safeMax;
                sliderPityProgress.value = clampedPity;
            }

            UpdateSummonCostLabels(chestId);
        }

        public void UpdatePlayerHeader(int level, long combatPower, long gold, long gems)
        {
            if (txtPlayerLevel != null) txtPlayerLevel.text = $"LV.{Mathf.Max(1, level)}";
            if (txtCombatPower != null) txtCombatPower.text = $"PWR: {Math.Max(0L, combatPower):N0}";
            if (txtGoldAmount != null) txtGoldAmount.text = $"{Math.Max(0L, gold):N0}";
            if (txtGemAmount != null) txtGemAmount.text = $"{Math.Max(0L, gems):N0}";
        }

        public void SetRequestInFlight(bool inFlight)
        {
            _isRequestInFlight = inFlight;
            if (panelLoadingOverlay != null) panelLoadingOverlay.SetActive(inFlight);
            if (btnSummon1x != null) btnSummon1x.interactable = !inFlight;
            if (btnSummon10x != null) btnSummon10x.interactable = !inFlight;
            if (btnAfkChest != null) btnAfkChest.interactable = !inFlight;
        }

        private void HandleSummonClicked(bool isTenPull)
        {
            if (_isRequestInFlight) return;
            SetRequestInFlight(true);
            OnSummonRequested?.Invoke(_selectedChest, isTenPull);
        }

        private void HandleAfkChestClicked()
        {
            if (_isRequestInFlight) return;
            SetRequestInFlight(true);
            OnAfkChestClaimRequested?.Invoke();
        }

        private void UpdateSummonCostLabels(SummonChestId chestId)
        {
            if (txtSummon1xCost == null || txtSummon10xCost == null) return;

            switch (chestId)
            {
                case SummonChestId.KhaaniiSan:
                case SummonChestId.DarkhniiSan:
                    txtSummon1xCost.text = "300 Gem";
                    txtSummon10xCost.text = "2,700 Gem (-10%)";
                    break;
                case SummonChestId.IkhKhaaniiDuudlaga:
                    txtSummon1xCost.text = "500 Gem";
                    txtSummon10xCost.text = "4,500 Gem (-10%)";
                    break;
                case SummonChestId.AyaniiBogts:
                    txtSummon1xCost.text = "Үнэгүй / Зар";
                    txtSummon10xCost.text = "10x Богц";
                    break;
                case SummonChestId.DainiiOlz:
                    txtSummon1xCost.text = "200 Арена";
                    txtSummon10xCost.text = "1,800 Арена";
                    break;
                case SummonChestId.UrgiinAvdar:
                    txtSummon1xCost.text = "150 Клан";
                    txtSummon10xCost.text = "1,350 Клан";
                    break;
            }
        }

        public static string GetChestDisplayNameMn(SummonChestId chestId) => chestId switch
        {
            SummonChestId.AyaniiBogts => "1. Аяны Богц",
            SummonChestId.DainiiOlz => "2. Дайны Олз",
            SummonChestId.UrgiinAvdar => "3. Ургийн Авдар",
            SummonChestId.KhaaniiSan => "4. Хааны Сан",
            SummonChestId.IkhKhaaniiDuudlaga => "5. Их Хааны Дуудлага",
            SummonChestId.DarkhniiSan => "6. Дархны Сан",
            _ => "Авдар"
        };
    }
}