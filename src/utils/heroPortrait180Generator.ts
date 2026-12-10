import { FactionGroupCode, RarityTier } from '../data/heroesMasterDatabase';

// Import all high-resolution AI-painted historical hero portraits (Polished Painterly Semi-Realistic 2:3)
import chinggisPortrait from '../assets/images/hero_chinggis_khan_ss_1794897044412.jpg';
import kublaiPortrait from '../assets/images/hero_kublai_khan_ss_1794967469639.jpg';
import subutaiPortrait from '../assets/images/hero_subutai_baatar_s_1794967473524.jpg';
import attilaPortrait from '../assets/images/hero_attila_hun_s_1795055022387.jpg';
import jebePortrait from '../assets/images/hero_jebe_archer_a_1795055022567.jpg';
import boorchuPortrait from '../assets/images/hero_boorchu_tank_a_1795055023474.jpg';
import bortePortrait from '../assets/images/hero_borte_ujin_a_1795055028640.jpg';
import mandukhaiPortrait from '../assets/images/hero_mandukhai_khatun_a_1795055023162.jpg';
import jamukhaPortrait from '../assets/images/hero_jamukha_gurkhan_a_1795055022795.jpg';
import mongolLightArcherPortrait from '../assets/images/hero_mongol_light_archer_c_1795056423272.jpg';
import moduChanyuPortrait from '../assets/images/hero_modu_chanyu_s_1795056421947.jpg';
import tomirisPortrait from '../assets/images/hero_tomiris_queen_s_1795056421865.jpg';
import batuKhanPortrait from '../assets/images/hero_batu_khan_s_1795091735140.jpg';
import hulaguKhanPortrait from '../assets/images/hero_hulagu_khan_s_1795091733452.jpg';
import ogedeiKhanPortrait from '../assets/images/hero_ogedei_khan_s_1795091860409.jpg';
import bilgeKhaganPortrait from '../assets/images/hero_bilge_khagan_a_1795091889268.jpg';
import jochiKhasarPortrait from '../assets/images/hero_jochi_khasar_a_1795091871577.jpg';
import muqaliNoyanPortrait from '../assets/images/hero_muqali_noyan_a_1795402335365.jpg';
import jochiKhanPortrait from '../assets/images/hero_jochi_khan_s_1795402329817.jpg';
import sorghaghtaniBekiPortrait from '../assets/images/hero_sorghaghtani_beki_s_1795402351979.jpg';
import kulTiginPortrait from '../assets/images/hero_kul_tigin_a_1795402332350.jpg';
import tonyukukPortrait from '../assets/images/hero_tonyukuk_a_1795483833611.jpg';
import yeluAbaojiPortrait from '../assets/images/hero_yelu_abaoji_a_1795483841718.jpg';
import hoelunEkhPortrait from '../assets/images/hero_hoelun_ekh_a_1795483842226.jpg';
import mongkeKhanPortrait from '../assets/images/hero_mongke_khan_a_1795483830040.jpg';
import dayanKhanPortrait from '../assets/images/hero_dayan_khan_a_1795483877498.jpg';
import galdanBoshugtuPortrait from '../assets/images/hero_galdan_boshigt_historical_1796088858853.jpg';
import bayanBaarinPortrait from '../assets/images/hero_bayan_baarin_a_1795483886940.jpg';

import alexanderPortrait from '../assets/images/hero_alexander_s_1794897045938.jpg';
import caesarPortrait from '../assets/images/hero_julius_caesar_ss_1794967476808.jpg';
import napoleonPortrait from '../assets/images/hero_napoleon_bonaparte_s_1795055029170.jpg';
import leonidasPortrait from '../assets/images/hero_leonidas_sparta_a_1795055029084.jpg';
import cleopatraPortrait from '../assets/images/hero_cleopatra_egypt_a_1795055022966.jpg';
import hannibalPortrait from '../assets/images/hero_hannibal_barca_a_1795055023399.jpg';
import joanOfArcPortrait from '../assets/images/hero_joan_of_arc_a_1795055029166.jpg';
import romanCenturionPortrait from '../assets/images/hero_roman_centurion_b_1795056422142.jpg';
import spartanHoplitePortrait from '../assets/images/hero_spartan_hoplite_c_1795062459662.jpg';
import gallicSkirmisherPortrait from '../assets/images/hero_gallic_skirmisher_d_1795062459072.jpg';
import scipioPortrait from '../assets/images/hero_scipio_africanus_s_1794974371146.jpg';
import augustusPortrait from '../assets/images/hero_augustus_octavian_ss_1795091821206.jpg';
import charlemagnePortrait from '../assets/images/hero_charlemagne_s_1795091733220.jpg';
import frederickGreatPortrait from '../assets/images/hero_frederick_great_s_1795402331183.jpg';
import pompeyGreatPortrait from '../assets/images/hero_pompey_great_s_1795402328670.jpg';
import trajanEmperorPortrait from '../assets/images/hero_trajan_emperor_s_1795402328099.jpg';
import alexanderSuvorovPortrait from '../assets/images/hero_alexander_suvorov_s_1795402328004.jpg';
import belisariusPortrait from '../assets/images/hero_belisarius_a_1795483877807.jpg';
import williamConquerorPortrait from '../assets/images/hero_william_conqueror_a_1795483928534.jpg';
import spartacusPortrait from '../assets/images/hero_spartacus_a_1795483962074.jpg';
import dukeWellingtonPortrait from '../assets/images/hero_duke_wellington_s_1795483917055.jpg';
import georgeWashingtonPortrait from '../assets/images/hero_george_washington_s_1795483913839.jpg';
import simonBolivarPortrait from '../assets/images/hero_simon_bolivar_s_1795483932370.jpg';

import saladinPortrait from '../assets/images/hero_saladin_s_1794897048724.jpg';
import richardPortrait from '../assets/images/hero_richard_lionheart_s_1795055027017.jpg';
import timurPortrait from '../assets/images/hero_timur_tamerlane_ss_1794967481388.jpg';
import baibarsPortrait from '../assets/images/hero_baibars_mamluk_a_1795055962861.jpg';
import avicennaPortrait from '../assets/images/hero_avicenna_physician_a_1795055963261.jpg';
import khalidPortrait from '../assets/images/hero_khalid_al_walid_a_1795055962285.jpg';
import mamlukCavalryPortrait from '../assets/images/hero_mamluk_cavalry_b_1795062457404.jpg';
import janissaryMusketeerPortrait from '../assets/images/hero_janissary_musketeer_b_1795062462680.jpg';
import persianImmortalPortrait from '../assets/images/hero_persian_immortal_c_1795062457495.jpg';
import desertCamelScoutPortrait from '../assets/images/hero_desert_camel_scout_d_1795062461809.jpg';
import suleimanPortrait from '../assets/images/hero_suleiman_magnificent_s_1795056422668.jpg';
import cyrusPortrait from '../assets/images/hero_cyrus_great_s_1795056421956.jpg';
import osmanIPortrait from '../assets/images/hero_osman_i_ss_1795091730008.jpg';
import mehmedIIPortrait from '../assets/images/hero_mehmed_ii_s_1795091736778.jpg';
import ramessesIIPortrait from '../assets/images/hero_ramesses_ii_s_1795091861498.jpg';
import akbarGreatPortrait from '../assets/images/hero_akbar_great_s_1795092054143.jpg';
import jalalAdDinPortrait from '../assets/images/hero_jalal_ad_din_s_1795402330839.jpg';
import naderShahPortrait from '../assets/images/hero_nader_shah_s_1795402333557.jpg';
import thutmoseIIIPortrait from '../assets/images/hero_thutmose_iii_s_1795402342400.jpg';
import shakaZuluPortrait from '../assets/images/hero_shaka_zulu_s_1795402332354.jpg';
import dariusIPortrait from '../assets/images/hero_darius_i_a_1795483966185.jpg';
import baburEmperorPortrait from '../assets/images/hero_babur_emperor_a_1795483995319.jpg';
import chandraguptaMauryaPortrait from '../assets/images/hero_chandragupta_maurya_s_1795483963599.jpg';
import mansaMusaPortrait from '../assets/images/hero_mansa_musa_a_1795484001308.jpg';
import selimIPortrait from '../assets/images/hero_selim_i_s_1795483965193.jpg';

import nobunagaPortrait from '../assets/images/hero_oda_nobunaga_ss_1794967481779.jpg';
import qinShiHuangPortrait from '../assets/images/hero_qin_shi_huang_ss_1795055961111.jpg';
import sunTzuPortrait from '../assets/images/hero_sun_tzu_strategist_s_1795055962209.jpg';
import guanYuPortrait from '../assets/images/hero_guan_yu_general_s_1795055963383.jpg';
import tomoePortrait from '../assets/images/hero_tomoe_gozen_a_1794897047352.jpg';
import yiSunSinPortrait from '../assets/images/hero_yi_sun_sin_admiral_s_1795055961181.jpg';
import zhugeLiangPortrait from '../assets/images/hero_zhuge_liang_a_1795055963598.jpg';
import musashiPortrait from '../assets/images/hero_miyamoto_musashi_a_1795055960546.jpg';
import ashokaPortrait from '../assets/images/hero_emperor_ashoka_a_1795055962209.jpg';
import mulanPortrait from '../assets/images/hero_hua_mulan_a_1795055962129.jpg';
import eliteSamuraiPortrait from '../assets/images/hero_elite_samurai_b_1795062464242.jpg';
import mingArcherPortrait from '../assets/images/hero_ming_archer_c_1795091882815.jpg';
import ashigaruSpearmanPortrait from '../assets/images/hero_ashigaru_spearman_d_1795062460365.jpg';
import caoCaoPortrait from '../assets/images/hero_cao_cao_s_1795091733033.jpg';
import liShiminTaizongPortrait from '../assets/images/hero_li_shimin_taizong_s_1795092047828.jpg';
import toyotomiHideyoshiPortrait from '../assets/images/hero_toyotomi_hideyoshi_s_1795092049452.jpg';
import tokugawaIeyasuPortrait from '../assets/images/hero_tokugawa_ieyasu_s_1795092065706.jpg';
import nurhaciPortrait from '../assets/images/hero_nurhaci_s_1795091737375.jpg';
import takedaShingenPortrait from '../assets/images/hero_takeda_shingen_a_1795402334677.jpg';
import xiangYuPortrait from '../assets/images/hero_xiang_yu_s_1795402446684.jpg';
import gwanggaetoGreatPortrait from '../assets/images/hero_gwanggaeto_great_s_1795402341814.jpg';
import tranHungDaoPortrait from '../assets/images/hero_tran_hung_dao_s_1795402328323.jpg';
import uesugiKenshinPortrait from '../assets/images/hero_uesugi_kenshin_a_1795484002557.jpg';
import yueFeiPortrait from '../assets/images/hero_yue_fei_a_1795484031298.jpg';
import wuZetianPortrait from '../assets/images/hero_wu_zetian_a_1795484033823.jpg';
import zhuYuanzhangPortrait from '../assets/images/hero_zhu_yuanzhang_s_1795484005859.jpg';
import simaYiPortrait from '../assets/images/hero_sima_yi_a_1795484041664.jpg';
import sunQuanPortrait from '../assets/images/hero_sun_quan_a_1795484038544.jpg';

// Wave 4 newly generated 2:3 historical hero portraits (21 portraits)
import jelmePortrait from '../assets/images/hero_jelme_a_1795516357773.jpg';
import khutulunPortrait from '../assets/images/hero_khutulun_a_1795516350294.jpg';
import altanKhanPortrait from '../assets/images/hero_altan_khan_a_1795516360279.jpg';
import kaiduKhanPortrait from '../assets/images/hero_kaidu_khan_a_1795516352195.jpg';
import keshigGuardPortrait from '../assets/images/hero_keshig_guard_b_1795516362226.jpg';
import haraldHardradaPortrait from '../assets/images/hero_harald_hardrada_a_1795516361552.jpg';
import boudicaPortrait from '../assets/images/hero_boudica_a_1795517072947.jpg';
import elCidPortrait from '../assets/images/hero_el_cid_a_1795516355096.jpg';
import gustavusAdolphusPortrait from '../assets/images/hero_gustavus_adolphus_a_1795517139457.jpg';
import alexanderNevskyPortrait from '../assets/images/hero_alexander_nevsky_a_1795517085387.jpg';
import constantineGreatPortrait from '../assets/images/hero_constantine_great_a_1795516382369.jpg';
import janSobieskiPortrait from '../assets/images/hero_jan_sobieski_a_1795516408157.jpg';
import vladImpalerPortrait from '../assets/images/hero_vlad_impaler_a_1795517069589.jpg';
import zenobiaPortrait from '../assets/images/hero_zenobia_a_1795516363978.jpg';
import tariqIbnZiyadPortrait from '../assets/images/hero_tariq_ibn_ziyad_a_1795516361251.jpg';
import ismailIPortrait from '../assets/images/hero_ismail_i_a_1795517053933.jpg';
import hatshepsutPortrait from '../assets/images/hero_hatshepsut_a_1795516397771.jpg';
import minamotoYoshitsunePortrait from '../assets/images/hero_minamoto_yoshitsune_a_1795516470078.jpg';
import hattoriHanzoPortrait from '../assets/images/hero_hattori_hanzo_a_1795516412078.jpg';
import liuBeiPortrait from '../assets/images/hero_liu_bei_a_1795516362606.jpg';
import zhengHePortrait from '../assets/images/hero_zheng_he_a_1795517088714.jpg';

// Wave 5 newly generated 2:3 historical hero portraits (19 portraits)
import janZizkaPortrait from '../assets/images/hero_jan_zizka_a_1795576254040.jpg';
import themistoclesPortrait from '../assets/images/hero_themistocles_a_1795576256242.jpg';
import pyrrhusEpirusPortrait from '../assets/images/hero_pyrrhus_epirus_a_1795576258196.jpg';
import artemisiaIPortrait from '../assets/images/hero_artemisia_i_a_1795576260924.jpg';
import harunAlRashidPortrait from '../assets/images/hero_harun_al_rashid_a_1795576263746.jpg';
import ibnKhaldunPortrait from '../assets/images/hero_ibn_khaldun_a_1795576266388.jpg';
import shajarAlDurrPortrait from '../assets/images/hero_shajar_al_durr_b_1795576268650.jpg';
import liuBangPortrait from '../assets/images/hero_liu_bang_a_1795576271204.jpg';
import yeonGaesomunPortrait from '../assets/images/hero_yeon_gaesomun_a_1795576273354.jpg';
import frederickBarbarossaPortrait from '../assets/images/hero_frederick_barbarossa_a_1795576275464.jpg';
import fuHaoPortrait from '../assets/images/hero_fu_hao_a_1795576278894.jpg';
import ahmoseIPortrait from '../assets/images/hero_ahmose_i_a_1795576279962.jpg';
import periclesPortrait from '../assets/images/hero_pericles_a_1795576282496.jpg';
import epaminondasPortrait from '../assets/images/hero_epaminondas_a_1795576284892.jpg';
import aurelianPortrait from '../assets/images/hero_aurelian_a_1795576401284.jpg';
import marcusAureliusPortrait from '../assets/images/hero_marcus_aurelius_a_1795576403169.jpg';
import kingArthurPortrait from '../assets/images/hero_king_arthur_a_1795576404875.jpg';
import charlesMartelPortrait from '../assets/images/hero_charles_martel_a_1795576409107.jpg';
import ivanIIIPortrait from '../assets/images/hero_ivan_iii_a_1795576420575.jpg';
import alfredGreatPortrait from '../assets/images/hero_alfred_great_a_1795577050236.jpg';
import ulughBegPortrait from '../assets/images/hero_ulugh_beg_a_1795577133178.jpg';
import ablaiKhanPortrait from '../assets/images/hero_ablai_khan_a_1795577149268.jpg';

// Wave 6 final 31 newly generated 2:3 historical hero portraits (completing 180 / 180 heroes 100%)
import aethelflaedPortrait from '../assets/images/hero_aethelflaed_a_1795599473047.jpg';
import philipAugustusPortrait from '../assets/images/hero_philip_augustus_a_1795599474699.jpg';
import bertrandDuGuesclinPortrait from '../assets/images/hero_bertrand_du_guesclin_a_1795599474904.jpg';
import ragnarLodbrokPortrait from '../assets/images/hero_ragnar_lodbrok_a_1795599476282.jpg';
import cnutGreatPortrait from '../assets/images/hero_cnut_great_a_1795599477368.jpg';
import dmitryDonskoyPortrait from '../assets/images/hero_dmitry_donskoy_a_1795599478301.jpg';
import samudraguptaPortrait from '../assets/images/hero_samudragupta_a_1795599478297.jpg';
import raniLakshmibaiPortrait from '../assets/images/hero_rani_lakshmibai_a_1795599478576.jpg';
import aminaZazzauPortrait from '../assets/images/hero_amina_zazzau_a_1795599481372.jpg';
import nzingaPortrait from '../assets/images/hero_nzinga_a_1795599483165.jpg';
import hayreddinBarbarossaPortrait from '../assets/images/hero_hayreddin_barbarossa_a_1795599482770.jpg';
import kimYuSinPortrait from '../assets/images/hero_kim_yu_sin_a_1795599642906.jpg';
import kimDeokRyeongPortrait from '../assets/images/hero_kim_deok_ryeong_a_1795599646127.jpg';
import sakamotoRyomaPortrait from '../assets/images/hero_sakamoto_ryoma_a_1795599647113.jpg';
import trungSistersPortrait from '../assets/images/hero_trung_sisters_a_1795599647765.jpg';
import leLoiPortrait from '../assets/images/hero_le_loi_a_1795599647757.jpg';
import geronimoPortrait from '../assets/images/hero_geronimo_a_1795599650935.jpg';
import tecumsehPortrait from '../assets/images/hero_tecumseh_a_1795599650903.jpg';
import mikhailKutuzovPortrait from '../assets/images/hero_mikhail_kutuzov_a_1795599650974.jpg';
import skanderbegPortrait from '../assets/images/hero_skanderbeg_a_1795599652747.jpg';
import qiJiguangPortrait from '../assets/images/hero_qi_jiguang_a_1795599652769.jpg';
import saigoTakamoriPortrait from '../assets/images/hero_saigo_takamori_a_1795599762792.jpg';
import vikingBerserkerPortrait from '../assets/images/hero_viking_berserker_b_1795599762822.jpg';
import romanGladiatorPortrait from '../assets/images/hero_roman_gladiator_c_1795599763027.jpg';
import medievalKnightPortrait from '../assets/images/hero_medieval_knight_c_1795599763809.jpg';
import musketeerPortrait from '../assets/images/hero_musketeer_c_1795599766368.jpg';
import sarissaPhalangitePortrait from '../assets/images/hero_sarissa_phalangite_d_1795599766164.jpg';
import hashashinAssassinPortrait from '../assets/images/hero_hashashin_assassin_b_1795599767840.jpg';
import ghulamSoldierPortrait from '../assets/images/hero_ghulam_soldier_c_1795599769237.jpg';
import shaolinMonkPortrait from '../assets/images/hero_shaolin_monk_b_1795599770000.jpg';
import ninjaPortrait from '../assets/images/hero_ninja_b_1795599771730.jpg';

// Wave 7: 40 Dedicated Era & Life-Stage Variant Hero Portraits (HC181–HC220, completing 220/220 unique cards!)
import hc181YoungTemujinPortrait from '../assets/images/hc181_young_temujin_1795747595980.jpg';
import hc182KublaiYuanPortrait from '../assets/images/hc182_kublai_yuan_1795747599075.jpg';
import hc183SubutaiWestPortrait from '../assets/images/hc183_subutai_west_1795747600467.jpg';
import hc184CaesarDictatorPortrait from '../assets/images/hc184_caesar_dictator_1795747601981.jpg';
import hc185NapoleonEmperorPortrait from '../assets/images/hc185_napoleon_emperor_1795747605174.jpg';
import hc186NobunagaDemonPortrait from '../assets/images/hc186_nobunaga_demon_1795747607887.jpg';
import hc187ModuShanyuPortrait from '../assets/images/hc187_modu_shanyu_1795747610132.jpg';
import hc188BilgeKhaganPortrait from '../assets/images/hc188_bilge_khagan_1795747613455.jpg';
import hc189AttilaWestPortrait from '../assets/images/hc189_attila_west_1795747613587.jpg';
import hc190TimurAnkaraPortrait from '../assets/images/hc190_timur_ankara_1795747617365.jpg';
import hc191RamessesKadeshPortrait from '../assets/images/hc191_ramesses_kadesh_1795747642580.jpg';
import hc192QinUnifierPortrait from '../assets/images/hc192_qin_unifier_1795747622294.jpg';
import hc193SuleimanZenithPortrait from '../assets/images/hc193_suleiman_zenith_1795747624390.jpg';
import hc194AshokaDhammaPortrait from '../assets/images/hc194_ashoka_dhamma_1795747628668.jpg';
import hc195JamukhaAndaPortrait from '../assets/images/hc195_jamukha_anda_1795747629793.jpg';
import hc196JamukhaGurkhanPortrait from '../assets/images/hc196_jamukha_gurkhan_1795747686863.jpg';
import hc197BoorchuFirstPortrait from '../assets/images/hc197_boorchu_first_1795747632606.jpg';
import hc198BoorchuSteedsPortrait from '../assets/images/hc198_boorchu_steeds_1795747687446.jpg';
import hc199JebeJirgoadaiPortrait from '../assets/images/hc199_jebe_jirgoadai_1795747686828.jpg';
import hc200JebeCaucasusPortrait from '../assets/images/hc200_jebe_caucasus_1795747638753.jpg';
import hc201BorteEmpressPortrait from '../assets/images/hc201_borte_empress_1795747713897.jpg';
import hc202LeonidasAgogePortrait from '../assets/images/hc202_leonidas_agoge_1795747715468.jpg';
import hc203HannibalSaguntumPortrait from '../assets/images/hc203_hannibal_saguntum_1795747718121.jpg';
import hc204HannibalCannaePortrait from '../assets/images/hc204_hannibal_cannae_1795747721654.jpg';
import hc205JoanDomremyPortrait from '../assets/images/hc205_joan_domremy_1795747723168.jpg';
import hc206JoanOrleansPortrait from '../assets/images/hc206_joan_orleans_1795747725258.jpg';
import hc207RichardArsufPortrait from '../assets/images/hc207_richard_arsuf_1795747727378.jpg';
import hc208SaladinVizierPortrait from '../assets/images/hc208_saladin_vizier_1795747728459.jpg';
import hc209SaladinHattinPortrait from '../assets/images/hc209_saladin_hattin_1795747732876.jpg';
import hc210KhalidUhudPortrait from '../assets/images/hc210_khalid_uhud_1795747733170.jpg';
import hc211KhalidYarmoukPortrait from '../assets/images/hc211_khalid_yarmouk_1795747737072.jpg';
import hc212CyrusAnshanPortrait from '../assets/images/hc212_cyrus_anshan_1795747737341.jpg';
import hc213CyrusBabylonPortrait from '../assets/images/hc213_cyrus_babylon_1795747816144.jpg';
import hc214DariusSpearPortrait from '../assets/images/hc214_darius_spear_1795747817146.jpg';
import hc215DariusKingPortrait from '../assets/images/hc215_darius_king_1795747819492.jpg';
import hc216TokugawaMotoyasuPortrait from '../assets/images/hc216_tokugawa_motoyasu_1795747821967.jpg';
import hc217TokugawaShogunPortrait from '../assets/images/hc217_tokugawa_shogun_1795747824728.jpg';
import hc218YiSunSinOfficerPortrait from '../assets/images/hc218_yisunsin_officer_1795747827352.jpg';
import hc219YiSunSinHansanPortrait from '../assets/images/hc219_yisunsin_hansan_1795747828785.jpg';
import hc220ZhugeRedCliffsPortrait from '../assets/images/hc220_zhuge_redcliffs_1795747829804.jpg';

// === ШИНЭ БАЛАНС ТЭЛЭЛТ v8.0 (40 КАРТ: HC221–HC272 · ТУС БҮРИЙН ТҮҮХЭН ЭРИН, СОЁЛЫН ФОНТОЙ ОРИГИНАЛ ПОРТРЕТ) ===
import hc221PhilipMacedonPortrait from '../assets/images/hc221_philip_macedon_1795771287565.jpg';
import hc222ZhaoYunPortrait from '../assets/images/hc222_zhao_yun_1795771288923.jpg';
import hc223HondaTadakatsuPortrait from '../assets/images/hc223_honda_tadakatsu_1795771290056.jpg';
import hc224PtolemySoterPortrait from '../assets/images/hc224_ptolemy_soter_1795771291918.jpg';
import hc225SanadaYukimuraPortrait from '../assets/images/hc225_sanada_yukimura_1795771293952.jpg';
import hc226IphicratesPortrait from '../assets/images/hc226_iphicrates_1795771293289.jpg';
import hc227AgesilausIIPortrait from '../assets/images/hc227_agesilaus_ii_1795771295501.jpg';
import hc228ChilaunBaatarPortrait from '../assets/images/hc228_chilaun_baatar_1795771297421.jpg';
import hc229HippocratesPortrait from '../assets/images/hc229_hippocrates_1795771298201.jpg';
import hc230AlZahrawiPortrait from '../assets/images/hc230_al_zahrawi_1795771298494.jpg';
import hc231HuaTuoPortrait from '../assets/images/hc231_hua_tuo_1795771300764.jpg';
import hc232FlorenceNightingalePortrait from '../assets/images/hc232_florence_nightingale_1795771302007.jpg';
import hc233GalenPergamonPortrait from '../assets/images/hc233_galen_pergamon_1795771309121.jpg';
import hc234RufaydaAslamiyaPortrait from '../assets/images/hc234_rufayda_aslamiya_1795771302960.jpg';
import hc235ZhangZhongjingPortrait from '../assets/images/hc235_zhang_zhongjing_1795771308650.jpg';
import hc236RashidSinanPortrait from '../assets/images/hc236_rashid_sinan_1795771308284.jpg';
import hc237JingKePortrait from '../assets/images/hc237_jing_ke_1795771309587.jpg';
import hc238ZhuanZhuPortrait from '../assets/images/hc238_zhuan_zhu_1795771307526.jpg';
import hc239MarcusBrutusPortrait from '../assets/images/hc239_marcus_brutus_1795771388443.jpg';
import hc240NieZhengPortrait from '../assets/images/hc240_nie_zheng_1795771489352.jpg';
import hc241YuRangPortrait from '../assets/images/hc241_yu_rang_1795771490680.jpg';
import hc242ArchimedesPortrait from '../assets/images/hc242_archimedes_1795771388735.jpg';
import hc243OrbanArtilleryPortrait from '../assets/images/hc243_orban_artillery_1795771491885.jpg';
import hc244IsmailTrebuchetPortrait from '../assets/images/hc244_ismail_trebuchet_1795771389452.jpg';
import hc245VaubanPortrait from '../assets/images/hc245_vauban_1795771494378.jpg';
import hc246MoziPortrait from '../assets/images/hc246_mozi_1795771389393.jpg';
import hc247NasuYoichiPortrait from '../assets/images/hc247_nasu_yoichi_1795771496816.jpg';
import hc248SurenaPortrait from '../assets/images/hc248_surena_1795771495926.jpg';
import hc249LiGuangPortrait from '../assets/images/hc249_li_guang_1795771389889.jpg';
import hc250YesunggeMergenPortrait from '../assets/images/hc250_yesungge_mergen_1795771499067.jpg';
import hc251YeluChucaiPortrait from '../assets/images/hc251_yelu_chucai_1795771499918.jpg';
import hc252FabiusMaximusPortrait from '../assets/images/hc252_fabius_maximus_1795771327519.jpg';
import hc253NizamAlMulkPortrait from '../assets/images/hc253_nizam_al_mulk_1795771389806.jpg';
import hc254SunBinPortrait from '../assets/images/hc254_sun_bin_1795771389036.jpg';
import hc255KusunokiMasashigePortrait from '../assets/images/hc255_kusunoki_masashige_1795771388856.jpg';
import hc256ArminiusPortrait from '../assets/images/hc256_arminius_1795771388151.jpg';
import hc257AntarahShaddadPortrait from '../assets/images/hc257_antarah_shaddad_1795771388498.jpg';
import hc258FlaviusAetiusPortrait from '../assets/images/hc258_flavius_aetius_1795771389628.jpg';
import hc259SultanQutuzPortrait from '../assets/images/hc259_sultan_qutuz_1795771388561.jpg';
import hc260BorokhulaBaatarPortrait from '../assets/images/hc260_borokhula_baatar_1795771388860.jpg';
import hc261PeterTheGreatPortrait from '../assets/images/hc261_peter_the_great_1796095910052.jpg';
import hc262CatherineTheGreatPortrait from '../assets/images/hc262_catherine_the_great_1796095910394.jpg';
import hc263YermakTimofeyevichPortrait from '../assets/images/hc263_yermak_timofeyevich_1796095913258.jpg';
import hc264IlyaMurometsPortrait from '../assets/images/hc264_ilya_muromets_1796099624162.jpg';
import hc265SviatoslavIPortrait from '../assets/images/hc265_sviatoslav_i_1796099628071.jpg';
import hc266RussianStreltsyPortrait from '../assets/images/hc266_russian_streltsy_1796099631265.jpg';
import hc267OttoVonBismarckPortrait from '../assets/images/hc267_otto_von_bismarck_1796095914673.jpg';
import hc268QueenElizabethIPortrait from '../assets/images/hc268_queen_elizabeth_i_1796095916235.jpg';
import hc269HernanCortesPortrait from '../assets/images/hc269_hernan_cortes_1796099632275.jpg';
import hc270IsabellaCastilePortrait from '../assets/images/hc270_isabella_castile_1796099635091.jpg';
import hc271PolishWingedHussarPortrait from '../assets/images/hc271_polish_winged_hussar_1796095916326.jpg';
import hc272TeutonicKnightPortrait from '../assets/images/hc272_teutonic_knight_1796099635520.jpg';

export const ERA_VARIANT_40_PORTRAITS: Record<string, string> = {
  HC181: hc181YoungTemujinPortrait,
  HC182: hc182KublaiYuanPortrait,
  HC183: hc183SubutaiWestPortrait,
  HC184: hc184CaesarDictatorPortrait,
  HC185: hc185NapoleonEmperorPortrait,
  HC186: hc186NobunagaDemonPortrait,
  HC187: hc187ModuShanyuPortrait,
  HC188: hc188BilgeKhaganPortrait,
  HC189: hc189AttilaWestPortrait,
  HC190: hc190TimurAnkaraPortrait,
  HC191: hc191RamessesKadeshPortrait,
  HC192: hc192QinUnifierPortrait,
  HC193: hc193SuleimanZenithPortrait,
  HC194: hc194AshokaDhammaPortrait,
  HC195: hc195JamukhaAndaPortrait,
  HC196: hc196JamukhaGurkhanPortrait,
  HC197: hc197BoorchuFirstPortrait,
  HC198: hc198BoorchuSteedsPortrait,
  HC199: hc199JebeJirgoadaiPortrait,
  HC200: hc200JebeCaucasusPortrait,
  HC201: hc201BorteEmpressPortrait,
  HC202: hc202LeonidasAgogePortrait,
  HC203: hc203HannibalSaguntumPortrait,
  HC204: hc204HannibalCannaePortrait,
  HC205: hc205JoanDomremyPortrait,
  HC206: hc206JoanOrleansPortrait,
  HC207: hc207RichardArsufPortrait,
  HC208: hc208SaladinVizierPortrait,
  HC209: hc209SaladinHattinPortrait,
  HC210: hc210KhalidUhudPortrait,
  HC211: hc211KhalidYarmoukPortrait,
  HC212: hc212CyrusAnshanPortrait,
  HC213: hc213CyrusBabylonPortrait,
  HC214: hc214DariusSpearPortrait,
  HC215: hc215DariusKingPortrait,
  HC216: hc216TokugawaMotoyasuPortrait,
  HC217: hc217TokugawaShogunPortrait,
  HC218: hc218YiSunSinOfficerPortrait,
  HC219: hc219YiSunSinHansanPortrait,
  HC220: hc220ZhugeRedCliffsPortrait,
};

export const BALANCE_EXPANSION_40_PORTRAITS: Record<string, string> = {
  HC221: hc221PhilipMacedonPortrait,
  HC222: hc222ZhaoYunPortrait,
  HC223: hc223HondaTadakatsuPortrait,
  HC224: hc224PtolemySoterPortrait,
  HC225: hc225SanadaYukimuraPortrait,
  HC226: hc226IphicratesPortrait,
  HC227: hc227AgesilausIIPortrait,
  HC228: hc228ChilaunBaatarPortrait,
  HC229: hc229HippocratesPortrait,
  HC230: hc230AlZahrawiPortrait,
  HC231: hc231HuaTuoPortrait,
  HC232: hc232FlorenceNightingalePortrait,
  HC233: hc233GalenPergamonPortrait,
  HC234: hc234RufaydaAslamiyaPortrait,
  HC235: hc235ZhangZhongjingPortrait,
  HC236: hc236RashidSinanPortrait,
  HC237: hc237JingKePortrait,
  HC238: hc238ZhuanZhuPortrait,
  HC239: hc239MarcusBrutusPortrait,
  HC240: hc240NieZhengPortrait,
  HC241: hc241YuRangPortrait,
  HC242: hc242ArchimedesPortrait,
  HC243: hc243OrbanArtilleryPortrait,
  HC244: hc244IsmailTrebuchetPortrait,
  HC245: hc245VaubanPortrait,
  HC246: hc246MoziPortrait,
  HC247: hc247NasuYoichiPortrait,
  HC248: hc248SurenaPortrait,
  HC249: hc249LiGuangPortrait,
  HC250: hc250YesunggeMergenPortrait,
  HC251: hc251YeluChucaiPortrait,
  HC252: hc252FabiusMaximusPortrait,
  HC253: hc253NizamAlMulkPortrait,
  HC254: hc254SunBinPortrait,
  HC255: hc255KusunokiMasashigePortrait,
  HC256: hc256ArminiusPortrait,
  HC257: hc257AntarahShaddadPortrait,
  HC258: hc258FlaviusAetiusPortrait,
  HC259: hc259SultanQutuzPortrait,
  HC260: hc260BorokhulaBaatarPortrait,
  HC261: hc261PeterTheGreatPortrait,
  HC262: hc262CatherineTheGreatPortrait,
  HC263: hc263YermakTimofeyevichPortrait,
  HC264: hc264IlyaMurometsPortrait,
  HC265: hc265SviatoslavIPortrait,
  HC266: hc266RussianStreltsyPortrait,
  HC267: hc267OttoVonBismarckPortrait,
  HC268: hc268QueenElizabethIPortrait,
  HC269: hc269HernanCortesPortrait,
  HC270: hc270IsabellaCastilePortrait,
  HC271: hc271PolishWingedHussarPortrait,
  HC272: hc272TeutonicKnightPortrait,
  // BibleCode EXP_001..EXP_052 aliases for direct lookup
  EXP_001: hc221PhilipMacedonPortrait,
  EXP_002: hc222ZhaoYunPortrait,
  EXP_003: hc223HondaTadakatsuPortrait,
  EXP_004: hc224PtolemySoterPortrait,
  EXP_005: hc225SanadaYukimuraPortrait,
  EXP_006: hc226IphicratesPortrait,
  EXP_007: hc227AgesilausIIPortrait,
  EXP_008: hc228ChilaunBaatarPortrait,
  EXP_009: hc229HippocratesPortrait,
  EXP_010: hc230AlZahrawiPortrait,
  EXP_011: hc231HuaTuoPortrait,
  EXP_012: hc232FlorenceNightingalePortrait,
  EXP_013: hc233GalenPergamonPortrait,
  EXP_014: hc234RufaydaAslamiyaPortrait,
  EXP_015: hc235ZhangZhongjingPortrait,
  EXP_016: hc236RashidSinanPortrait,
  EXP_017: hc237JingKePortrait,
  EXP_018: hc238ZhuanZhuPortrait,
  EXP_019: hc239MarcusBrutusPortrait,
  EXP_020: hc240NieZhengPortrait,
  EXP_021: hc241YuRangPortrait,
  EXP_022: hc242ArchimedesPortrait,
  EXP_023: hc243OrbanArtilleryPortrait,
  EXP_024: hc244IsmailTrebuchetPortrait,
  EXP_025: hc245VaubanPortrait,
  EXP_026: hc246MoziPortrait,
  EXP_027: hc247NasuYoichiPortrait,
  EXP_028: hc248SurenaPortrait,
  EXP_029: hc249LiGuangPortrait,
  EXP_030: hc250YesunggeMergenPortrait,
  EXP_031: hc251YeluChucaiPortrait,
  EXP_032: hc252FabiusMaximusPortrait,
  EXP_033: hc253NizamAlMulkPortrait,
  EXP_034: hc254SunBinPortrait,
  EXP_035: hc255KusunokiMasashigePortrait,
  EXP_036: hc256ArminiusPortrait,
  EXP_037: hc257AntarahShaddadPortrait,
  EXP_038: hc258FlaviusAetiusPortrait,
  EXP_039: hc259SultanQutuzPortrait,
  EXP_040: hc260BorokhulaBaatarPortrait,
  EXP_041: hc261PeterTheGreatPortrait,
  EXP_042: hc262CatherineTheGreatPortrait,
  EXP_043: hc263YermakTimofeyevichPortrait,
  EXP_044: hc264IlyaMurometsPortrait,
  EXP_045: hc265SviatoslavIPortrait,
  EXP_046: hc266RussianStreltsyPortrait,
  EXP_047: hc267OttoVonBismarckPortrait,
  EXP_048: hc268QueenElizabethIPortrait,
  EXP_049: hc269HernanCortesPortrait,
  EXP_050: hc270IsabellaCastilePortrait,
  EXP_051: hc271PolishWingedHussarPortrait,
  EXP_052: hc272TeutonicKnightPortrait,
};

export const AI_PAINTED_HERO_PORTRAITS: Record<string, string> = {
  // === БҮЛЭГ 1: ТАЛ НУТГИЙН ЭЗЭД (STEPPE_LORDS · 35/35 100% БҮРЭН!) ===
  HC_001: chinggisPortrait,
  HC_002: kublaiPortrait,
  HC_003: subutaiPortrait,
  HC_004: attilaPortrait,
  HC_005: jebePortrait,
  HC_006: boorchuPortrait,
  HC_007: bortePortrait,
  HC_008: mandukhaiPortrait,
  HC_009: jamukhaPortrait,
  HC_010: mongolLightArcherPortrait,
  CAND_001: moduChanyuPortrait,
  CAND_002: bilgeKhaganPortrait,
  CAND_003: tonyukukPortrait,
  CAND_004: yeluAbaojiPortrait,
  CAND_005: jochiKhasarPortrait,
  CAND_006: hoelunEkhPortrait,
  CAND_007: ogedeiKhanPortrait,
  CAND_008: batuKhanPortrait,
  CAND_009: mongkeKhanPortrait,
  CAND_010: hulaguKhanPortrait,
  CAND_011: muqaliNoyanPortrait,
  CAND_012: dayanKhanPortrait,
  CAND_013: galdanBoshugtuPortrait,
  CAND_014: keshigGuardPortrait,
  CAND_015: mongolLightArcherPortrait,
  CAND_016: moduChanyuPortrait,
  CAND_069: jelmePortrait,
  CAND_070: jochiKhanPortrait,
  CAND_071: sorghaghtaniBekiPortrait,
  CAND_072: khutulunPortrait,
  CAND_073: altanKhanPortrait,
  CAND_077: tomirisPortrait,
  CAND_125: kaiduKhanPortrait,
  CAND_126: bayanBaarinPortrait,
  CAND_127: kulTiginPortrait,

  // === БҮЛЭГ 2: ӨРНӨДИЙН БАЙЛДАН ДАГУУЛАГЧИД (WESTERN_CONQUERORS · 59/59 100% БҮРЭН!) ===
  HC_011: alexanderPortrait,
  HC_012: caesarPortrait,
  HC_013: napoleonPortrait,
  HC_014: leonidasPortrait,
  HC_015: cleopatraPortrait,
  HC_016: hannibalPortrait,
  HC_017: joanOfArcPortrait,
  HC_018: romanCenturionPortrait,
  HC_019: spartanHoplitePortrait,
  HC_020: gallicSkirmisherPortrait,
  CAND_017: scipioPortrait,
  CAND_018: belisariusPortrait,
  CAND_019: charlemagnePortrait,
  CAND_020: williamConquerorPortrait,
  CAND_021: haraldHardradaPortrait,
  CAND_022: spartacusPortrait,
  CAND_023: boudicaPortrait,
  CAND_024: elCidPortrait,
  CAND_025: janZizkaPortrait,
  CAND_026: frederickGreatPortrait,
  CAND_027: gustavusAdolphusPortrait,
  CAND_028: dukeWellingtonPortrait,
  CAND_029: themistoclesPortrait,
  CAND_030: pyrrhusEpirusPortrait,
  CAND_031: vikingBerserkerPortrait,
  CAND_032: romanGladiatorPortrait,
  CAND_033: medievalKnightPortrait,
  CAND_034: musketeerPortrait,
  CAND_035: sarissaPhalangitePortrait,
  CAND_074: augustusPortrait,
  CAND_075: pompeyGreatPortrait,
  CAND_076: frederickBarbarossaPortrait,
  CAND_086: periclesPortrait,
  CAND_087: epaminondasPortrait,
  CAND_088: trajanEmperorPortrait,
  CAND_089: aurelianPortrait,
  CAND_090: marcusAureliusPortrait,
  CAND_091: kingArthurPortrait,
  CAND_092: alfredGreatPortrait,
  CAND_093: aethelflaedPortrait,
  CAND_094: charlesMartelPortrait,
  CAND_095: philipAugustusPortrait,
  CAND_096: bertrandDuGuesclinPortrait,
  CAND_097: ragnarLodbrokPortrait,
  CAND_098: cnutGreatPortrait,
  CAND_099: alexanderNevskyPortrait,
  CAND_100: dmitryDonskoyPortrait,
  CAND_101: ivanIIIPortrait,
  CAND_121: georgeWashingtonPortrait,
  CAND_122: simonBolivarPortrait,
  CAND_123: geronimoPortrait,
  CAND_124: tecumsehPortrait,
  CAND_128: constantineGreatPortrait,
  CAND_129: alexanderSuvorovPortrait,
  CAND_130: mikhailKutuzovPortrait,
  CAND_131: janSobieskiPortrait,
  CAND_132: vladImpalerPortrait,
  CAND_133: skanderbegPortrait,

  // === БҮЛЭГ 3: ЦӨЛИЙН АРСЛАНГУУД (DESERT_LIONS · 42/42 100% БҮРЭН!) ===
  HC_021: saladinPortrait,
  HC_022: richardPortrait,
  HC_023: timurPortrait,
  HC_024: baibarsPortrait,
  HC_025: avicennaPortrait,
  HC_026: khalidPortrait,
  HC_027: mamlukCavalryPortrait,
  HC_028: janissaryMusketeerPortrait,
  HC_029: persianImmortalPortrait,
  HC_030: desertCamelScoutPortrait,
  CAND_036: cyrusPortrait,
  CAND_037: dariusIPortrait,
  CAND_038: artemisiaIPortrait,
  CAND_039: zenobiaPortrait,
  CAND_040: tariqIbnZiyadPortrait,
  CAND_041: harunAlRashidPortrait,
  CAND_042: jalalAdDinPortrait,
  CAND_043: mehmedIIPortrait,
  CAND_044: suleimanPortrait,
  CAND_045: baburEmperorPortrait,
  CAND_046: ibnKhaldunPortrait,
  CAND_047: shajarAlDurrPortrait,
  CAND_048: hashashinAssassinPortrait,
  CAND_049: ghulamSoldierPortrait,
  CAND_078: osmanIPortrait,
  CAND_079: ismailIPortrait,
  CAND_080: naderShahPortrait,
  CAND_082: ramessesIIPortrait,
  CAND_083: thutmoseIIIPortrait,
  CAND_084: hatshepsutPortrait,
  CAND_085: ahmoseIPortrait,
  CAND_102: chandraguptaMauryaPortrait,
  CAND_105: raniLakshmibaiPortrait,
  CAND_106: mansaMusaPortrait,
  CAND_107: shakaZuluPortrait,
  CAND_108: aminaZazzauPortrait,
  CAND_109: nzingaPortrait,
  CAND_110: ulughBegPortrait,
  CAND_111: ablaiKhanPortrait,
  CAND_112: selimIPortrait,
  CAND_113: hayreddinBarbarossaPortrait,
  CAND_134: akbarGreatPortrait,

  // === БҮЛЭГ 4: ДОРНЫН ИХ ЖАНЖИД (EASTERN_GENERALS · 44/44 100% БҮРЭН!) ===
  HC_031: nobunagaPortrait,
  HC_032: qinShiHuangPortrait,
  HC_033: sunTzuPortrait,
  HC_034: guanYuPortrait,
  HC_035: mulanPortrait,
  HC_036: musashiPortrait,
  HC_037: zhugeLiangPortrait,
  HC_038: eliteSamuraiPortrait,
  HC_039: mingArcherPortrait,
  HC_040: ashigaruSpearmanPortrait,
  CAND_050: toyotomiHideyoshiPortrait,
  CAND_051: tokugawaIeyasuPortrait,
  CAND_052: takedaShingenPortrait,
  CAND_053: uesugiKenshinPortrait,
  CAND_054: minamotoYoshitsunePortrait,
  CAND_055: tomoePortrait,
  CAND_056: hattoriHanzoPortrait,
  CAND_057: xiangYuPortrait,
  CAND_058: liuBangPortrait,
  CAND_059: caoCaoPortrait,
  CAND_060: liuBeiPortrait,
  CAND_061: liShiminTaizongPortrait,
  CAND_062: yueFeiPortrait,
  CAND_063: wuZetianPortrait,
  CAND_064: yiSunSinPortrait,
  CAND_065: yeonGaesomunPortrait,
  CAND_066: zhengHePortrait,
  CAND_067: shaolinMonkPortrait,
  CAND_068: ninjaPortrait,
  CAND_081: fuHaoPortrait,
  CAND_103: ashokaPortrait,
  CAND_104: samudraguptaPortrait,
  CAND_114: kimYuSinPortrait,
  CAND_115: gwanggaetoGreatPortrait,
  CAND_116: kimDeokRyeongPortrait,
  CAND_117: sakamotoRyomaPortrait,
  CAND_118: trungSistersPortrait,
  CAND_119: tranHungDaoPortrait,
  CAND_120: leLoiPortrait,
  CAND_135: zhuYuanzhangPortrait,
  CAND_136: qiJiguangPortrait,
  CAND_137: nurhaciPortrait,
  CAND_138: saigoTakamoriPortrait,
  CAND_139: simaYiPortrait,
  CAND_140: sunQuanPortrait,
};

export const FACTION_DEFAULT_PAINTED_PORTRAITS: Record<FactionGroupCode, string[]> = {
  STEPPE_LORDS: [
    chinggisPortrait,
    kublaiPortrait,
    subutaiPortrait,
    attilaPortrait,
    jebePortrait,
    boorchuPortrait,
    bortePortrait,
    mandukhaiPortrait,
    jamukhaPortrait,
    mongolLightArcherPortrait,
    moduChanyuPortrait,
    tomirisPortrait,
    batuKhanPortrait,
    hulaguKhanPortrait,
    ogedeiKhanPortrait,
    bilgeKhaganPortrait,
    jochiKhasarPortrait,
    muqaliNoyanPortrait,
    jochiKhanPortrait,
    sorghaghtaniBekiPortrait,
    kulTiginPortrait,
    tonyukukPortrait,
    yeluAbaojiPortrait,
    hoelunEkhPortrait,
    mongkeKhanPortrait,
    dayanKhanPortrait,
    galdanBoshugtuPortrait,
    bayanBaarinPortrait,
    jelmePortrait,
    khutulunPortrait,
    altanKhanPortrait,
    kaiduKhanPortrait,
    keshigGuardPortrait,
  ],
  WESTERN_CONQUERORS: [
    alexanderPortrait,
    caesarPortrait,
    napoleonPortrait,
    leonidasPortrait,
    cleopatraPortrait,
    hannibalPortrait,
    joanOfArcPortrait,
    romanCenturionPortrait,
    spartanHoplitePortrait,
    gallicSkirmisherPortrait,
    scipioPortrait,
    augustusPortrait,
    charlemagnePortrait,
    frederickGreatPortrait,
    pompeyGreatPortrait,
    trajanEmperorPortrait,
    alexanderSuvorovPortrait,
    belisariusPortrait,
    williamConquerorPortrait,
    spartacusPortrait,
    dukeWellingtonPortrait,
    georgeWashingtonPortrait,
    simonBolivarPortrait,
    aethelflaedPortrait,
    philipAugustusPortrait,
    bertrandDuGuesclinPortrait,
    ragnarLodbrokPortrait,
    cnutGreatPortrait,
    dmitryDonskoyPortrait,
    geronimoPortrait,
    tecumsehPortrait,
    mikhailKutuzovPortrait,
    skanderbegPortrait,
    vikingBerserkerPortrait,
    romanGladiatorPortrait,
    medievalKnightPortrait,
    musketeerPortrait,
    sarissaPhalangitePortrait,
  ],
  DESERT_LIONS: [
    saladinPortrait,
    richardPortrait,
    timurPortrait,
    baibarsPortrait,
    avicennaPortrait,
    khalidPortrait,
    mamlukCavalryPortrait,
    janissaryMusketeerPortrait,
    persianImmortalPortrait,
    desertCamelScoutPortrait,
    suleimanPortrait,
    cyrusPortrait,
    osmanIPortrait,
    mehmedIIPortrait,
    ramessesIIPortrait,
    akbarGreatPortrait,
    jalalAdDinPortrait,
    naderShahPortrait,
    thutmoseIIIPortrait,
    shakaZuluPortrait,
    dariusIPortrait,
    baburEmperorPortrait,
    chandraguptaMauryaPortrait,
    mansaMusaPortrait,
    selimIPortrait,
    raniLakshmibaiPortrait,
    aminaZazzauPortrait,
    nzingaPortrait,
    hayreddinBarbarossaPortrait,
    hashashinAssassinPortrait,
    ghulamSoldierPortrait,
  ],
  EASTERN_GENERALS: [
    nobunagaPortrait,
    qinShiHuangPortrait,
    sunTzuPortrait,
    guanYuPortrait,
    mulanPortrait,
    musashiPortrait,
    zhugeLiangPortrait,
    eliteSamuraiPortrait,
    mingArcherPortrait,
    ashigaruSpearmanPortrait,
    toyotomiHideyoshiPortrait,
    tokugawaIeyasuPortrait,
    tomoePortrait,
    caoCaoPortrait,
    liShiminTaizongPortrait,
    yiSunSinPortrait,
    ashokaPortrait,
    nurhaciPortrait,
    takedaShingenPortrait,
    xiangYuPortrait,
    gwanggaetoGreatPortrait,
    tranHungDaoPortrait,
    uesugiKenshinPortrait,
    yueFeiPortrait,
    wuZetianPortrait,
    zhuYuanzhangPortrait,
    simaYiPortrait,
    sunQuanPortrait,
    samudraguptaPortrait,
    kimYuSinPortrait,
    kimDeokRyeongPortrait,
    sakamotoRyomaPortrait,
    trungSistersPortrait,
    leLoiPortrait,
    qiJiguangPortrait,
    saigoTakamoriPortrait,
    shaolinMonkPortrait,
    ninjaPortrait,
  ],
};

export interface HeroHistoricalCostumeNote {
  heroId: string;
  batchGroup: 'BATCH_1_STEPPE' | 'BATCH_2_WESTERN' | 'BATCH_3_DESERT' | 'BATCH_4_EASTERN';
  eraAndCiv: string;
  costumeAndArmorDetail: string;
  facialAndLegendTrait: string;
}

export const HERO_HISTORICAL_COSTUME_NOTES: Record<string, HeroHistoricalCostumeNote> = {
  HC_001: {
    heroId: 'HC_001',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс',
    costumeAndArmorDetail: 'Их Хааны алтан хээтэй торгон дээл, булган эмжээр, ялтсан төмөр хуяг, Есөн хөлт цагаан туг',
    facialAndLegendTrait: 'Бүргэд мэт хурц харцтай, буурал суусан сахалтай, Тэнгэрийн зарлигт Их Хаан',
  },
  HC_002: {
    heroId: 'HC_002',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Юань Гүрэн / Их Монгол',
    costumeAndArmorDetail: 'Алт мөнгөн луу хээтэй Их Хааны ёслолын дээл, эрдэнийн чулуун бүс, хаш тамга',
    facialAndLegendTrait: 'Буурь суурьтай ухаалаг төрх, Дорно-Өрнийг холбосон Эзэн Хаан',
  },
  HC_003: {
    heroId: 'HC_003',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монголын Урианхай Жанжин',
    costumeAndArmorDetail: 'Аян дайны хүнд төмөр ялтсан хуяг, чонын арьсан нөмрөг, дуулга',
    facialAndLegendTrait: 'Чингисийн Дөрвөн Нохойн нэг, 60 гаруй тулаанд ялагдаагүй сорвитой ахмад жанжин',
  },
  HC_004: {
    heroId: 'HC_004',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'V зуун · Хүннү / Европын Хүн Гүрэн',
    costumeAndArmorDetail: 'Хүннү алтан хайрсан хуяг, чонын арьсан нөмрөг, эвэр нум, домогт Ангарагийн Илд (Sword of Mars)',
    facialAndLegendTrait: '«Тэнгэрийн Ташуур» хочит сүрдэм харцтай, сүлжсэн үстэй талын эзэн хаан',
  },
  HC_005: {
    heroId: 'HC_005',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс (Бэсүд овог)',
    costumeAndArmorDetail: 'Хөнгөн ширэн ба төмөр ялтсан хуяг, хүрэн улаан дээл, эвэр нум, улаан өдөт дуут сум',
    facialAndLegendTrait: 'Мөрөн дээрээ цагаан шонхор суулгасан, Чингис хааны хүзүүвчийг харваж баатар цол хүртсэн мэргэн харваач',
  },
  HC_006: {
    heroId: 'HC_006',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс (Арулад овог)',
    costumeAndArmorDetail: 'Хүнд төмөр ялтсан хуяг, цоохор ирвэсний арьсан зах, хүрэл тольт бамбай, хүнд төмөр бялуу',
    facialAndLegendTrait: 'Тэмүжиний бага насны үнэнч анд, Хүлэг Боорчи · урд эгнээний нугаршгүй хамгаалагч',
  },
  HC_007: {
    heroId: 'HC_007',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс (Хонгирад овог)',
    costumeAndArmorDetail: 'Тогосны өд, оюу, сувд шигтгэсэн өндөр Богтаг малгай, алтан гарьд хээтэй цагаан торгон дээл',
    facialAndLegendTrait: 'Их Монгол Улсын Тэргүүн Их Хатан, хаш хундага ба алтан тамга түшсэн цэцэн ухаант эх',
  },
  HC_008: {
    heroId: 'HC_008',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XV зуун · Монголын Бага Хаадын Үе',
    costumeAndArmorDetail: 'Мөнгөн сийлбэртэй дуулга, хөх торгон дээлэн дээр давхарласан ялтсан хуяг, эвэр нум',
    facialAndLegendTrait: 'Дөчин түмэн Монголыг дахин нэгтгэж, хүлэг морин дээрээс тулалдсан дайчин Сэцэн Хатан',
  },
  HC_009: {
    heroId: 'HC_009',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XII–XIII зуун · Жадаран Аймаг',
    costumeAndArmorDetail: 'Гүн хөх торгон дээл, хар төмөр ялтсан хуяг, саарал чонын арьсан нөмрөг, мөнгөн бариулт хос сэлэм',
    facialAndLegendTrait: 'Тэмүжиний гурав дахь удаагийн анд бөгөөд Гүр Хан цолт хурц ухаант өрсөлдөгч',
  },
  HC_010: {
    heroId: 'HC_010',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монголын Морин Цэрэг',
    costumeAndArmorDetail: 'Үстэй лоовууз дуулга, ширэн ялтсан хуяг, ногоон цэмбэн дээл, үйсэн саадаг',
    facialAndLegendTrait: 'Морины давхиан дунд эргэж харвадаг Парфян харвалтын мастер залуу морьтон',
  },
  CAND_001: {
    heroId: 'CAND_001',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'МЭӨ III зуун · Хүннү Гүрэн',
    costumeAndArmorDetail: 'Алтан бүргэд оройт үстэй дуулга, хүрэл-төмөр ялтсан хуяг, домогт «Дуут сум» ба эвэр нум',
    facialAndLegendTrait: 'Төв Азийн анхны нүүдэлчдийн эзэнт гүрнийг үндэслэгч Модун Шаньюй',
  },
  CAND_077: {
    heroId: 'CAND_077',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'МЭӨ VI зуун · Массагет / Скиф-Сака',
    costumeAndArmorDetail: 'Амьтны загварт алтан буга-грифон титэм, нарны тольт хүрэл хайрсан хуяг, Сака акинак илд ба сүх',
    facialAndLegendTrait: 'Персийн Кир хааныг бут цохисон Төв Азийн тал нутгийн эрэлхэг Томирис Хатан',
  },
  HC_011: {
    heroId: 'HC_011',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ IV зуун · Македон / Эллиний Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Арслангийн дүрст алтан-хүрэл дуулга, Македон линоторакс хуяг, улаан нөмрөг',
    facialAndLegendTrait: 'Дэлхийн талыг байлдан дагуулсан залуу хаан Александр Македонский',
  },
  HC_012: {
    heroId: 'HC_012',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ I зуун · Ромын Бүгд Найрамдах Улс',
    costumeAndArmorDetail: 'Алтан лаврын титэм (Laurel Wreath), сийлбэртэй Ромын жанжны хуяг, пурпур улаан нөмрөг',
    facialAndLegendTrait: 'Галлийг байлдан дагуулагч, Ромын аугаа жанжин ба төрийн зүтгэлтэн Юлий Цезарь',
  },
  HC_013: {
    heroId: 'HC_013',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XIX зууны эхэн · Францын Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Алдарт хоёр эвэрт хар бүрх малгай (Bicorne), алтан мөрдөст хар хөх дүрэмт хувцас, Хүндэт Легионы одон, дуран',
    facialAndLegendTrait: 'Аустерлицийн нарны дор их бууны батарейг удирдаж буй Францын Эзэн Хаан Наполеон',
  },
  HC_014: {
    heroId: 'HC_014',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ 480 он · Эртний Спарта',
    costumeAndArmorDetail: 'Улаан хялгасан залаат Коринф хүрэл дуулга, Λ (Ламбда) тэмдэгт хүрэл Аспис бамбай, Дори жад, улаан нөмрөг',
    facialAndLegendTrait: 'Фермопилийн хавцалд 300 Спарта дайчдаа тэргүүлэн зогссон Леонид Хаан',
  },
  HC_015: {
    heroId: 'HC_015',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ I зуун · Птолемейн Египет',
    costumeAndArmorDetail: 'Гурвалсан алтан наж могойт (Uraeus) титэм, номин ба оюу шигтгээт Усех хүзүүний зүүлт, цагаан маалинган өмсгөл',
    facialAndLegendTrait: 'Александрийн ордны тагтан дээр Анх таяг барин зогсох Египетийн сүүлчийн Фараон Клеопатра',
  },
  HC_016: {
    heroId: 'HC_016',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ III зуун · Карфаген Гүрэн',
    costumeAndArmorDetail: 'Арслан мөрөвчтэй Карфаген хүрэл хайрсан хуяг, үслэг нөмрөг, Фальката илд, тактикийн газрын зураг',
    facialAndLegendTrait: 'Байлдааны заануудтайгаа цаст Альпийн нурууг давж Ромыг чичрүүлсэн Ганнибал Барка',
  },
  HC_017: {
    heroId: 'HC_017',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XV зуун · Зуун Жилийн Дайны Франц',
    costumeAndArmorDetail: '1420-иод оны мөнгөлөг Готик бүтэн төмөр хуяг, алтан сараана (Fleur-de-lis) хээтэй цагаан туг ба урт илд',
    facialAndLegendTrait: 'Орлеаны бүслэлтийг сэтэлж Францын армийг сэргээсэн эрэлхэг охин Жанна д’Арк',
  },
  HC_018: {
    heroId: 'HC_018',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'I зуун · Ромын Эзэнт Гүрний Легион',
    costumeAndArmorDetail: 'Хөндлөн улаан залаат (Crista Transversa) дуулга, Lorica Segmentata төмөр хуяг, Фалера одон, Скутум бамбай',
    facialAndLegendTrait: 'Тестудо (Яст мэлхий) хамгаалалтын жагсаалыг командлагч туршлагатай Ромын Центурион',
  },
  HC_019: {
    heroId: 'HC_019',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ V зуун · Эртний Грек / Спарта',
    costumeAndArmorDetail: 'Улаан-хар хялгасан залаат Коринф хүрэл дуулга, Линоторакс хуяг, Ламбда тэмдэгт хүрэл Аспис бамбай ба урт Дори жад',
    facialAndLegendTrait: 'Бамбайгаа залган Фаланга жагсаалаар тулалддаг Спартын хүнд явган цэрэг Гоплит',
  },
  HC_020: {
    heroId: 'HC_020',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ I зуун · Кельт / Галл Аймаг',
    costumeAndArmorDetail: 'Хүзүүний алтан Торк зүүлт, шоотой ноосон нөмрөг ба өмд (Braccae), шидэгч жад ба хүрэл товруутай зууван модон бамбай',
    facialAndLegendTrait: 'Шохойн уусмалаар босгосон шаргал үстэй, ойн отолтоос довтлогч эрэлхэг Галл Туршуул',
  },
  CAND_017: {
    heroId: 'CAND_017',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ III зуун · Ромын Бүгд Найрамдах Улс',
    costumeAndArmorDetail: 'Алтан сийлбэрт Ромын консулын хуяг, улаан залаат дуулга, Гладиус илд',
    facialAndLegendTrait: 'Замагийн тулаанд Ганнибалыг ялсан Ромын суут жанжин Скипион Африкан',
  },
  HC_021: {
    heroId: 'HC_021',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XII зуун · Айюбидын Султант Улс',
    costumeAndArmorDetail: 'Алтан хээтэй Дамаск ган дуулга, хөө хуяг, шар-хар торгон өмсгөл, тахир шамшир сэлэм',
    facialAndLegendTrait: 'Иерусалимыг чөлөөлсөн рыцарьлаг чанараараа алдаршсан Султан Саладин',
  },
  HC_022: {
    heroId: 'HC_022',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XII зуун · Английн Вант Улс / Загалмайтны Аян',
    costumeAndArmorDetail: 'Хөө хуяган дээрх титэмт дуулга, гурван алтан арслантай улаан-цагаан Плантагенет өмсгөл, хүнд Норман илд ба бамбай',
    facialAndLegendTrait: 'Арсуфын тулаанд Загалмайтны хүнд морин цэргийг удирдсан Ричард Арслан Зүрхт Хаан',
  },
  HC_023: {
    heroId: 'HC_023',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XIV зуун · Төмөрийн Эзэнт Гүрэн (Самарканд)',
    costumeAndArmorDetail: 'Оюу ба алтан шигтгээт Түрэг-Монгол дуулга, хүнд ялтсан хуяг, үнэт торгон дээл',
    facialAndLegendTrait: 'Самаркандын эзэн, Ази тивийг донсолгосон байлдан дагуулагч Доголон Төмөр (Тамерлан)',
  },
  HC_024: {
    heroId: 'HC_024',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XIII зуун · Египетийн Мамлюкийн Султант Улс',
    costumeAndArmorDetail: 'Араб бичээст алтан Мамлюк дуулга, хөө ба ялтсан хуяг, мөрөн дээрх цоохор ирвэсний арьс, Дамаск сэлэм',
    facialAndLegendTrait: '«Ирвэс» хочит Кипчак гаралтай Мамлюк жанжин, Айн-Жалутын ялагч Султан Бейбарс',
  },
  HC_025: {
    heroId: 'HC_025',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XI зуун · Перс / Бухарын Алтан Үе',
    costumeAndArmorDetail: 'Алтан хатгамалтай гүн номин хөх эрдэмтний халат дээл, цагаан чалма малгай, «Анагаах Ухааны Канон» судар ба ногоон охь',
    facialAndLegendTrait: 'Орчин үеийн анагаах ухааны эцэг болсон Персийн их эрдэмтэн, оточ Ибн Сина (Авиценна)',
  },
  HC_026: {
    heroId: 'HC_026',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'VII зуун · Арабын Халифат (Ярмукийн Тулаан)',
    costumeAndArmorDetail: 'Улаан-элсэн өнгийн куфия алчуураар ороосон ган дуулга, хөө хуяг, хос шулуун Араб сэлэм',
    facialAndLegendTrait: 'Зуу гаруй тулаанд нэг ч ялагдаагүй «Аллахын Илд» хочит жанжин Халид ибн аль-Валид',
  },
  HC_027: {
    heroId: 'HC_027',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XIII–XIV зуун · Каирын Мамлюкийн Султант Улс',
    costumeAndArmorDetail: 'Нүүр халхалсан хөө хуяган гивлүүрт дуулга, алтадмал ялтсан хуяг, хуягт Араб хүлэг морь, Дамаск сэлэм ба сийлбэрт дугуй бамбай',
    facialAndLegendTrait: 'Загалмайтнууд болон Ил Хаадын довтолгоог зогсоосон Мамлюкийн хүнд морин цэрэг',
  },
  HC_028: {
    heroId: 'HC_028',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XVI зуун · Османы Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Алтан халбаганы тогтоогчтой цагаан эсгий Бөрк малгай, улаан-хөх Долман хүрэм, гуулин дарины сав, урт бялтат буу (Tüfek) ба Ятаган сэлэм',
    facialAndLegendTrait: 'Цайз бүслэлт болон галт зэвсгийн эгнээнд тэргүүлдэг Османы Султаны торгон цэрэг Янычар',
  },
  HC_029: {
    heroId: 'HC_029',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'МЭӨ VI–V зуун · Ахеменидийн Перс (Персеполь)',
    costumeAndArmorDetail: 'Нүүрний хар гивлүүр, шар тиара малгай, алтан цэцгэн хээт Элам-Перс өмсгөл доорх хүрэл хайрсан хуяг, 8 хэлбэрийн Геррон бамбай ба алтан анар жимсгэнэ суурьтай жад',
    facialAndLegendTrait: 'Тулаанд нэг цэрэг унахад нөгөө нь шууд нөхөж ямагт 10,000 тоогоо хадгалдаг Персийн Хааны «Үхэшгүй Мянгат»',
  },
  HC_030: {
    heroId: 'HC_030',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'Дундад зуун · Арабын Цөл',
    costumeAndArmorDetail: 'Элсэн шуурганаас хамгаалах Литам нүүрний алчуур, гүн хөх цөлийн нөмрөг, нэг бөхт Араб тэмээ (Dromedary) ба богино эвэр нум',
    facialAndLegendTrait: 'Усгүй манхан цөлийг туулж дайсны ар талыг тагнадаг хурдан Тэмээт Туршуул',
  },
  CAND_036: {
    heroId: 'CAND_036',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'МЭӨ VI зуун · Ахеменидийн Персийн Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Шүдэлсэн алтан Кидарис титэм, далавчит арслантай нил ягаан Перс хааны өмсгөл, Кирийн Бортого бичээс',
    facialAndLegendTrait: 'Персийн анхны их гүрнийг үндэслэгч, «Хаадын Хаан» Кир II',
  },
  CAND_044: {
    heroId: 'CAND_044',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XVI зуун · Османы Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Бадмаараг өдөт аварга цагаан Кавук чалма, алтан хээтэй улаан-хүрэн Кафтан, Килиж сэлэм ба Хуулийн зарлиг',
    facialAndLegendTrait: 'Османы эзэнт гүрнийг оргилд нь хүргэсэн «Хууль Тогтоогч» Сулейман Хаан',
  },
  HC_031: {
    heroId: 'HC_031',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XVI зуун · Японы Сэнгокү Үе',
    costumeAndArmorDetail: 'Хар-алтан Нанбан (Европ-Самурай хосолсон) хуяг, улаан нөмрөг, катана ба Танегашима галт буу',
    facialAndLegendTrait: 'Японыг нэгтгэх эхлэлийг тавьсан «Зургаа дахь Тэнгэрийн Чөтгөр Хаан» Ода Нобунага',
  },
  HC_032: {
    heroId: 'HC_032',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'МЭӨ 221 он · Цинь Улс (Эртний Хятад)',
    costumeAndArmorDetail: 'Хар-алтан луутай Эзэн хааны Мяньфу өмсгөл, хаш унжлагат Мяньгуань титэм, хүрэл Цинь илд ба Төрийн хаш тамга',
    facialAndLegendTrait: 'Хятадыг анх удаа нэгтгэж Цагаан Хэрэм ба Шавар Армийг бүтээсэн Анхны Эзэн Хаан Цинь Ши Хуанди',
  },
  HC_033: {
    heroId: 'HC_033',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'МЭӨ VI зуун · Хавар-Намрын Үе (У Улс)',
    costumeAndArmorDetail: 'Хүрэл хайрсан хуяг дээрх хүрэн улаан торгон жанжны өмсгөл, хаш чимэгт гуань малгай, хулсан дээр бичсэн «Дайтах Урлаг» судар',
    facialAndLegendTrait: 'Дэлхийн цэргийн стратегийн эцэг болсон суут сэтгэгч Сүн Цзы',
  },
  HC_034: {
    heroId: 'HC_034',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'III зуун · Гурван Улсын Үе (Шу Хань)',
    costumeAndArmorDetail: 'Алтан үүлэн хээтэй ногоон торгон жанжны дээл, хүрэл уулан хээт хуяг, домогт «Хөх Луу Хавирган Сар» Гуаньдао жад',
    facialAndLegendTrait: 'Урт сайхан сахал, улаан хүрэл царай, андгай тангараг ба дайны бурхан хэмээн шүтэгдсэн Гуань Юй',
  },
  HC_035: {
    heroId: 'HC_035',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'V зуун · Умард Вэй Улс (Хятад)',
    costumeAndArmorDetail: 'Улаан туузаар боосон дайчин үс, хос хүрэл тольт Мингуанзя ялтсан хуяг, улаан нөмрөг, Цзянь илд ба нум сум',
    facialAndLegendTrait: 'Эцгийнхээ оронд 12 жил хилийн цэрэгт тулалдаж гавьяа байгуулсан домогт баатар Хуа Мулан',
  },
  HC_036: {
    heroId: 'HC_036',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XVII зууны эхэн · Эдо Үеийн Япон',
    costumeAndArmorDetail: 'Аян замд элэгдсэн хар хөх кимоно ба хаори, төмөр цээживч, хоёр гартаа Катана ба Вакизаши хос илд барьсан Нитен Ичи-рю зогсолт',
    facialAndLegendTrait: '60 гаруй халз тулаанд нэг ч ялагдаагүй, «Таван Цагаригийн Судар»-ыг туурвигч Миямото Мусаши',
  },
  HC_037: {
    heroId: 'HC_037',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'III зуун · Гурван Улсын Үе (Шу Хань)',
    costumeAndArmorDetail: 'Тогоруу хатгамалтай цагаан-мөнгөлөг торгон нөмрөг, өндөр эрдэмтний малгай, цагаан өдөн дэвүүр',
    facialAndLegendTrait: 'Улаан хадны тулаанд салхины чигийг урьдчилан тааварлаж галт хөлгүүдийг шатаасан «Хэвтээ Луу» Жугэ Лян',
  },
  HC_038: {
    heroId: 'HC_038',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XVI зуун · Японы Сэнгокү Үе',
    costumeAndArmorDetail: 'Алтан хавирган саран чимэгт Кабуто дуулга, чөтгөрийн дүрст Мэнпо төмөр баг, хар-улаан лакадсан Тосэй-Гусоку хуяг, нурууны Сашимоно туг ба Катана илд',
    facialAndLegendTrait: 'Бүсидо ёсыг сахиж гардан тулаанд тэргүүлдэг Японы Сэнгокү үеийн Самурай Элит Дайчин',
  },
  HC_039: {
    heroId: 'HC_039',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XV зуун · Мин Гүрний Цагаан Хэрэм',
    costumeAndArmorDetail: 'Улаан хялгасан залаат конус төмөр дуулга, гуулин хадааст хөх Динзя бригантин хуяг, Мин гүрний эвэр нум ба саадаг',
    facialAndLegendTrait: 'Хойд хилийн Цагаан хэрмийн цамхаг дээрээс галт сум харвадаг Мин гүрний мэргэн харваач',
  },
  HC_040: {
    heroId: 'HC_040',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XV–XVII зуун · Сэнгокү Япон',
    costumeAndArmorDetail: 'Алтан овгийн сүлдтэй конус хэлбэрийн хар төмөр Зингаса малгай, Окэгава-до цээжний төмөр хуяг, урт хулсан Яри жад',
    facialAndLegendTrait: 'Хулсан хаалтны ардаас урт жадны хана босгон морин цэргийг тогтоодог Ашигару явган цэрэг',
  },
  CAND_002: {
    heroId: 'CAND_002',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'VIII зуун · Хожуу Түрэгийн Хаант Улс (683–734)',
    costumeAndArmorDetail: 'Археологийн олдвороор сэргээсэн алтан гарьд-шувуутай Билгэ хааны титэм, оюу-алтан Согд-Түрэг кафтан, төмөр ялтсан цээживч, Орхоны руни хөшөө',
    facialAndLegendTrait: '«Дээр хөх тэнгэр, доор бор дэлхий бий болохуйд...» хэмээн Орхоны гэрэлт хөшөөг босгосон Билгэ Хаган',
  },
  CAND_005: {
    heroId: 'CAND_005',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс (Боржигин)',
    costumeAndArmorDetail: 'Чонын арьсан захтай хүрэн дээл, хар төмөр ялтсан хуяг, хүнд ширэн харваачийн ханцуйвч, том эвэр нум ба үйсэн саадаг',
    facialAndLegendTrait: 'Чингис хааны төрсөн дүү, хүчирхэг бөх бөгөөд «Хавт Хасар» алдарт мэргэн харваач',
  },
  CAND_007: {
    heroId: 'CAND_007',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс (Хархорум, 1229–1241)',
    costumeAndArmorDetail: 'Булган эмжээртэй хөх-алтан насиж торгон дээл, үслэг хааны малгай, алтан мөрөвч, мөнгөн модон усан оргилуурт Хархорумын ордон',
    facialAndLegendTrait: 'Их Монгол Улсын 2-р Их Хаан, Өртөө зам ба Хархорум нийслэлийг цогцлоосон Өгэдэй Хаан',
  },
  CAND_008: {
    heroId: 'CAND_008',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Алтан Ордны Улс (1240-өөд он)',
    costumeAndArmorDetail: 'Хар адууны хялгасан залаат конус төмөр дуулга, шилүүсний арьсан нөмрөг, алт-төмөр ялтсан хуяг, талын махир сэлэм',
    facialAndLegendTrait: 'Өрнөдийн их аян дайныг удирдаж Алтан Ордны Улсыг үндэслэсэн Сайн Хаан Бат',
  },
  CAND_010: {
    heroId: 'CAND_010',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Ил Хаант Улс (Перс / Багдад)',
    costumeAndArmorDetail: 'Оюу шигтгээтэй Монгол-Перс алтадмал ялтсан хуяг, хөө хуяган хүзүүвчт дуулга, төмөр бялуу ба бүслэлтийн газрын зураг',
    facialAndLegendTrait: 'Перс болон Багдадыг байлдан дагуулж Ил Хаант Улсыг үндэслэсэн Хүлэгү Хаан',
  },
  CAND_019: {
    heroId: 'CAND_019',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'VIII–IX зуун · Каролингийн Франкийн Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Найман өнцөгт Каролингийн эрдэнийн титэм, алт-төмөр хайрсан хуяг, хөх-улаан нөмрөг, домогт Жуайёз (Joyeuse) илд',
    facialAndLegendTrait: '«Европын Эцэг» хэмээгдсэн Франкийн хаан, Ариун Ромын Анхны Эзэн Хаан Шарлемань',
  },
  CAND_043: {
    heroId: 'CAND_043',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XV зуун · Османы Эзэнт Гүрэн (1453 · Константинополь)',
    costumeAndArmorDetail: 'Улаан таж оройт цагаан Османы чалма, булган захтай алтан хээтэй улаан кафтан, Дамаск хөө хуяг, Базилика аварга их буунууд',
    facialAndLegendTrait: '21 насандаа Константинополь хотыг эзэлж дундад зууныг өндөрлүүлсэн «Байлдан Дагуулагч» Султан Мехмед II',
  },
  CAND_050: {
    heroId: 'CAND_050',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XVI зуун · Сэнгокү Япон (Осака Цайз)',
    costumeAndArmorDetail: 'Наран цацрагт алтан Кабуто дуулга, Пауловния сүлдтэй улаан-алтан Тосэй-гусоку хуяг, алтан Гунбай дэвүүр',
    facialAndLegendTrait: 'Энгийн явган цэргээс Японы Хоёр дахь Их Нэгтгэгч болсон «Тайко» Тоётоми Хидэёси',
  },
  CAND_051: {
    heroId: 'CAND_051',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: '1600 он · Сэкигахара / Эдо Сёгунат (Япон)',
    costumeAndArmorDetail: 'Алтан ойм навчин эвэрт хар Кабуто, Гурван навчит Аой сүлдтэй хөх Зимбаори хүрэм, Сайхай тушаалын саваа',
    facialAndLegendTrait: 'Сэкигахарагийн тулаанд ялж 260 жилийн энх тайвныг тогтоосон Токугава Иэясу Сёгун',
  },
  CAND_055: {
    heroId: 'CAND_055',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XII зуун · Японы Гэнпэй Дайн',
    costumeAndArmorDetail: 'Улаан-алтан О-Ёрой самурай хуяг, урт Нагината сэлэмт жад, сакура цэцгийн салхи',
    facialAndLegendTrait: 'Мянган самурайтай эн зэрэгцэн тулалдсан Японы домогт эмэгтэй самурай Томоэ Годзэн',
  },
  CAND_059: {
    heroId: 'CAND_059',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'III зуун · Хожуу Хань / Гурван Улсын Вэй Улс',
    costumeAndArmorDetail: 'Хар лакадсан Хань ялтсан хуяг, хар-улаан үүлэн хээтэй канцлерын өмсгөл, хаш тээглүүрт Гуань малгай, Хань Цзянь илд ба хулсан судар',
    facialAndLegendTrait: 'Умард Хятадыг нэгтгэсэн суут стратегич, яруу найрагч бөгөөд Вэй улсын үндэслэгч Цао Цао',
  },
  CAND_061: {
    heroId: 'CAND_061',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'VII зуун · Тан Гүрэн (Чанъань)',
    costumeAndArmorDetail: 'Хос хүрэл тольт алтадмал Мингуанзя хуяг, луун мөрөвч, хар торгон Футоу хааны малгай, Хэндао шулуун сэлэм ба нум',
    facialAndLegendTrait: '«Тэнгэр Хаган» хэмээгдсэн Тан гүрний Алтан эринийг нээгч дайчин Эзэн Хаан Ли Шиминь (Тайцзун)',
  },
  CAND_064: {
    heroId: 'CAND_064',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XVI зуун · Солонгосын Чосон Улс',
    costumeAndArmorDetail: 'Алтан хадааст улаан Дужонгап хуяг, луу болон далавчит Чосон дуулга, Хвандо сэлэм, ард нь гал нээж буй Яст Мэлхий Онгоц',
    facialAndLegendTrait: '23 далайн тулаанд нэг ч хөлөг онгоцоо алдалгүй ялсан Солонгосын үндэсний баатар Адмирал Ли Сунсин',
  },
  CAND_074: {
    heroId: 'CAND_074',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ I – МЭ I зуун · Ромын Эзэнт Гүрэн (Pax Romana)',
    costumeAndArmorDetail: 'Прима Порта загварын хүрэл-зааны ясан сийлбэрт хуяг, пурпур улаан Палудаментум нөмрөг, алтан лаврын титэм, Аквила бүргэдтэй туг',
    facialAndLegendTrait: 'Ромыг тоосгон хотоос гантиган эзэнт гүрэн болгож Pax Romana-г тогтоосон Анхны Эзэн Хаан Октавиан Август',
  },
  CAND_078: {
    heroId: 'CAND_078',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XIII–XIV зуун · Анатолийн Түркмен Бейлик (Сөгүт)',
    costumeAndArmorDetail: 'Улаан-цагаан алчуур ороосон шовгор ган дуулга, хөө ба ялтсан хуяг, үслэг мөрөвчтэй ногоон кафтан, эртний Килиж сэлэм',
    facialAndLegendTrait: 'Зургаан зуун жил оршин тогтносон Османы Эзэнт Гүрний үндэс суурийг тавигч Осман I Гази',
  },
  CAND_082: {
    heroId: 'CAND_082',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'МЭӨ XIII зуун · Шинэ Хаант Египет (Кадешийн Тулаан)',
    costumeAndArmorDetail: 'Алтан наж могойт хөх Хэпреш дайны титэм, алтадмал хүрэл хайрсан хуяг, номин чулуут Усех зүүлт, Хопеш тахир илд ба Абу Симбел',
    facialAndLegendTrait: 'Кадешийн тэргэн тулаанд эрэлхгээр байлдаж хүн төрөлхтний анхны энхийн гэрээг байгуулсан Их Фараон Рамсес II',
  },
  CAND_103: {
    heroId: 'CAND_103',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'МЭӨ III зуун · Энэтхэгийн Маурийн Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Эрдэнийн чулуут алтан чалма, сийлбэртэй алтан цээж хуяг, гүргэм шар торгон өмсгөл, Дхарма Хүрд ба арслант багана',
    facialAndLegendTrait: 'Энэтхэг тивийг нэгтгэж энэрэнгүй засаглалыг тогтоосон Маурийн Эзэн Хаан Ашока',
  },
  CAND_134: {
    heroId: 'CAND_134',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XVI зуун · Энэтхэгийн Их Моголын Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Маргад өдөт Моголын Пагри чалма, алтан шигтгээт Чар-Айна дөрвөн тольт ган хуяг, сувдан зүүлт, Шамшир сэлэм ба Фатехпур Сикри',
    facialAndLegendTrait: 'Цэргийн стратеги ба шашин-соёлын эв нэгдлээр Их Моголын Эзэнт Гүрнийг цэцэглүүлсэн Эзэн Хаан Акбар Агуу',
  },
  CAND_137: {
    heroId: 'CAND_137',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XVII зуун · Жүрчэн / Хожуу Жинь Улс (Найман Хошуу)',
    costumeAndArmorDetail: 'Гуулин хадааст алтан шар торгон бригантин хуяг, булган зах, улаан цацагт конус дуулга, Манж хүнд нум ба Шар Хошууны туг',
    facialAndLegendTrait: 'Жүрчэн аймгуудыг нэгтгэж Найман Хошууны цэргийн тогтолцоог бүтээсэн Нурхаци Хаан',
  },
  CAND_070: {
    heroId: 'CAND_070',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс (Зүчийн Улс / Кипчакийн тал)',
    costumeAndArmorDetail: 'Мөнгөн хээтэй Монгол конус төмөр дуулга, алтадмал ялтсан хуяг, мөнгөлөг чонын арьсан мөрөвч, хөх торгон дээл, үйсэн саадаг ба махир сэлэм',
    facialAndLegendTrait: 'Чингис хааны ууган хүү, Ойн иргэд болон Баруун жигүүрийн аян дайныг манлайлан Алтан Ордны суурийг тавьсан Зүчи Хаан',
  },
  CAND_071: {
    heroId: 'CAND_071',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс (Хархорум)',
    costumeAndArmorDetail: 'Тогосны өд, сувд, оюу шигтгэсэн өндөр улаан-алтан Богтаг малгай, булган захтай хүрэн улаан хоргой дээл, хааны алтан зарлиг ба хаш тамга',
    facialAndLegendTrait: 'Мөнх, Хубилай, Хүлэгү, Аригбөх дөрвөн их хааныг төрүүлж хүмүүжүүлсэн дэлхийн түүхэн дэх хамгийн цэцэн төрийн хатан Сорхагтани Бэхи',
  },
  CAND_011: {
    heroId: 'CAND_011',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монгол Улс (Жалайр · Гоо Ван)',
    costumeAndArmorDetail: 'Хар өдөн залаат төмөр дуулга, алтан тольт хар төмөр ялтсан хуяг, үслэг захтай нөмрөг, махир илд ба цагаан хялгасан туг',
    facialAndLegendTrait: 'Чингис хааны «Дөрвөн хүлэг»-ийн нэг, «Гоо Ван» цол хүртэн Алтан улсын эсрэг аян дайныг бие даан удирдсан их жанжин Мухулай',
  },
  CAND_127: {
    heroId: 'CAND_127',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'VIII зуун · Хожуу Түрэгийн Хаант Улс (Орхоны Хөндий)',
    costumeAndArmorDetail: 'Алтан янгир-чоно оройт Түрэг дуулга, оюу шигтгээтэй хүрэл-төмөр ялтсан хуяг, Ашина овгийн хөх дээл, Түрэг шулуун илд ба жад',
    facialAndLegendTrait: 'Билгэ хааны дүү, Орхоны гэрэлт хөшөөнд мөнхөрсөн Түрэгийн ялагдашгүй баатар жанжин Күл-Тегин',
  },
  CAND_088: {
    heroId: 'CAND_088',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'I–II зуун · Ромын Эзэнт Гүрэн (Оргил тэлэлтийн үе)',
    costumeAndArmorDetail: 'Алтан лаврын титэм, грифон ба аянга товойлгосон хүрэл булчинлаг хуяг, пурпур ягаан Палудаментум нөмрөг, зааны ясан бариулт Гладиус ба Траяны багана',
    facialAndLegendTrait: 'Даки болон Парфийг байлдан дагуулж Ромын эзэнт гүрний газар нутгийг түүхэн дээд хэмжээнд нь хүргэсэн «Optimus Princeps» Эзэн Хаан Траян',
  },
  CAND_075: {
    heroId: 'CAND_075',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ I зуун · Ромын Бүгд Найрамдах Улс',
    costumeAndArmorDetail: 'Арслан тольт алтадмал Ромын жанжны хуяг, гүн улаан нөмрөг, далайн трирем флотын командын очирт саваа ба газрын зураг',
    facialAndLegendTrait: 'Газар дундын тэнгисийн далайн дээрэмчдийг дарж, Дорно дахиныг эрхшээсэн Ромын Анхдугаар Триумвиратын их жанжин Помпей Агуу',
  },
  CAND_026: {
    heroId: 'CAND_026',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVIII зуун · Пруссийн Вант Улс (Долоон Жилийн Дайн)',
    costumeAndArmorDetail: 'Цагаан өдөт гурвалжин Трикорн малгай, Хар Бүргэдийн одонт Прусс хөх цэргийн мундир, шар торгон бүс, зааны ясан таяг ба гуулин дуран',
    facialAndLegendTrait: 'Лейтен, Росбахын тулаанд ташуу эгнээний тактикаар Европын их гүрнүүдийг ялсан Пруссийн суут хаан Фридрих II Агуу',
  },
  CAND_129: {
    heroId: 'CAND_129',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVIII зуун · Оросын Эзэнт Гүрэн (Альпийн Аян Дайн)',
    costumeAndArmorDetail: 'Алтан эмжээрт хоёр эвэрт малгай, Гэгээн Георгийн одонт ногоон-улаан генералиссимус дүрэмт хувцас, цэнхэр тууз, саарал аян дайны нөмрөг ба сэлэм',
    facialAndLegendTrait: '60 гаруй тулаанд нэг ч ялагдал хүлээгээгүй, цаст Альпийн нурууны Чөтгөрийн гүүрийг давсан Оросын Генералиссимус Александр Суворов',
  },
  CAND_083: {
    heroId: 'CAND_083',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'МЭӨ XV зуун · Шинэ Хаант Египет (18-р Династи · Мегиддо)',
    costumeAndArmorDetail: 'Алтан наж могойт өндөр хөх Хэпреш дайны титэм, номин ба оюу шигтгээт Усех хүзүүвч, алтан хайрсан цээж хуяг, Египет нум ба Хопеш илд',
    facialAndLegendTrait: '17 удаагийн аян дайнаар Египетийн эзэнт гүрнийг хамгийн том хэмжээнд нь тэлсэн «Эртний Египетийн Наполеон» Фараон Тутмос III',
  },
  CAND_042: {
    heroId: 'CAND_042',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XIII зуун · Хорезмын Эзэнт Гүрэн (Инд мөрний эрэг)',
    costumeAndArmorDetail: 'Араб бичээст шовгор Дамаск дуулга, хөө хуяган хүзүүвч, оюу-алтан ялтсан хуяг, маргад ногоон торгон дээл, дугуй бамбай ба Шамшир сэлэм',
    facialAndLegendTrait: 'Инд мөрний өндөр хадан хясаанаас морьтойгоо үсрэн гарч Чингис хааны хүндэтгэлийг хүлээсэн Хорезмын сүүлчийн эрэлхэг Султан Жалал ад-Дин',
  },
  CAND_107: {
    heroId: 'CAND_107',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XIX зууны эхэн · Өмнөд Африкийн Зулугийн Хаант Улс',
    costumeAndArmorDetail: 'Хааны тогорууны өдөт толгойн боолт, цоохор ирвэсний арьсан мөрөвч, хар-цагаан үхрийн ширэн том Исихлангу бамбай ба богино ишт Иклва жад',
    facialAndLegendTrait: '«Бухын Эвэр» бүслэлтийн тактик болон Иклва жадны шинэчлэлээр Өмнөд Африкт хүчирхэг гүрэн байгуулсан Зулугийн Хаан Шака',
  },
  CAND_080: {
    heroId: 'CAND_080',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XVIII зуун · Афшаридын Персийн Эзэнт Гүрэн',
    costumeAndArmorDetail: 'Маргад ба өдөт дөрвөн оройт улаан Кулах-и Надери титэм, эрдэнийн чулуут Чар-Айна дөрвөн тольт ган хуяг, алтан хээт Перс дээл, Шамшир ба сүх',
    facialAndLegendTrait: 'Тэмээн дээрх Замбурак хөнгөн их бууны тактикаар Дели хүртэл байлдан дагуулсан «Персийн Илд» Надир Шах',
  },
  CAND_057: {
    heroId: 'CAND_057',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'МЭӨ III зуун · Баруун Чу Улс (Чу-Ханийн Дайн)',
    costumeAndArmorDetail: 'Хүрэл гарьд титэм, арслан мөрөвчтэй хар-алтан Чу улсын ялтсан хуяг, улаан-хар жанжны нөмрөг, хүнд хүрэл Ци (Ji) сүхэн жад ба Ужуй хар хүлэг',
    facialAndLegendTrait: 'Жүлүгийн тулаанд тогоо шанагаа хагалан ухрах замгүй тулалдаж Цинь гүрний армийг бут цохисон Баруун Чугийн Баван Сян Юй',
  },
  CAND_115: {
    heroId: 'CAND_115',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'IV–V зуун · Солонгосын Когурё Гүрэн',
    costumeAndArmorDetail: 'Алтан гурван хөлт нарны шувуу (Самжоко) оройт Когурё ялтсан дуулга, хүнд хар-алтан Кэмамуса төмөр хуяг, улаан торгон өмсгөл, урт морин жад',
    facialAndLegendTrait: 'Манжуур болон Солонгосын хойгийн ихэнхийг нэгтгэн Когурё гүрний алтан үеийг цогцлоосон Гвангэтхо Агуу Хаан',
  },
  CAND_119: {
    heroId: 'CAND_119',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XIII зуун · Дай Вьет Улс (Чан Династи · 1288 Бахданг Гол)',
    costumeAndArmorDetail: 'Луун мөрөвчтэй алтан хайрсан Дай Вьет хуяг, маргад ногоон ба улаан луу хатгамалт жанжны өмсгөл, Вьетнам шулуун илд ба «Жанжид цэргүүдэд тунхаглах бичиг»',
    facialAndLegendTrait: 'Бахданг голын ёроолд төмөр үзүүрт гадас зоож далайн түрлэгээр Юань гүрний флотыг ялсан Вьетнамын их жанжин Чан Хынг Дао',
  },
  CAND_052: {
    heroId: 'CAND_052',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XVI зуун · Японы Сэнгокү Үе (Кай мужийн Бар)',
    costumeAndArmorDetail: 'Цагаан сарлагийн хялгасан дэлт (Шагума) алтан эвэрт Сува-Хосшё Кабуто дуулга, Дөрвөн алтан ромбо сүлдэт улаан Зимбаори хүрэм, «Фүринказан» бичигт төмөр Гунбай дэвүүр',
    facialAndLegendTrait: '«Салхи мэт хурдан, Ой мэт нам гүм, Гал мэт догшин, Уул мэт хөдлөшгүй» Фүринказан тугийн дор Сэнгокүгийн хамгийн хүчирхэг морьт армийг удирдсан Такеда Шинген',
  },
  CAND_003: {
    heroId: 'CAND_003',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'VII–VIII зуун · Хожуу Түрэгийн Хаант Улс (Орхоны Бичээс)',
    costumeAndArmorDetail: 'Чонын арьсан захтай гүн хөх торгон дээл, хүрэл товруутай ялтсан цээживч, руни бичээст модон таяг ба цэргийн газрын зураг, ард нь Орхоны гэрэлт хөшөө',
    facialAndLegendTrait: 'Гурван хааны төрийг түшилцэж Хожуу Түрэгийн эзэнт гүрнийг сэргээн мандуулсан мэргэн сайд, цэргийн их стратегич Билгэ Тонюкук',
  },
  CAND_004: {
    heroId: 'CAND_004',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'X зуун · Киданы Ляо Гүрэн (Шанжин нийслэл)',
    costumeAndArmorDetail: 'Булган эмжээрт алтадмал Кидан конус дуулга, алтан тольт ялтсан хуяг, улаан торгон хааны дээл, луу сийлбэрт бүс ба махир сэлэм',
    facialAndLegendTrait: 'Киданы найман аймгийг нэгтгэж Ляо эзэнт гүрнийг үндэслэсэн Их Хаан Елүй Абаоцзи',
  },
  CAND_006: {
    heroId: 'CAND_006',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XII–XIII зуун · Их Монгол Улс (Онон мөрний хөндий)',
    costumeAndArmorDetail: 'Шүр, сувд, мөнгөн утсан хээтэй Олхонууд хатны өндөр Богтаг малгай, булган захтай хүрэн улаан ба хөх торгон дээл, оюу шигтгээт мөнгөн бүс',
    facialAndLegendTrait: 'Онон мөрний хөвөөнд өнчирч хоцорсон хөвгүүдээ өсгөн хүмүүжүүлж Их Монгол Улсын суурийг тавилцсан Өүлэн Эх (Хөөлөн хатан)',
  },
  CAND_009: {
    heroId: 'CAND_009',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Их Монголын Эзэнт Гүрэн (Хархорум)',
    costumeAndArmorDetail: 'Алтан хайрсан хааны хуяг, гүн хөх луу хээтэй торгон дээл, булган эмжээрт дуулга, хаш тамга ба алтан бариулт сэлэм, ард нь Хархорумын Мөнгөн Мод',
    facialAndLegendTrait: 'Их Монголын эзэнт гүрний засаг захиргааг чангатгаж Багдад болон Өмнөд Сүнгийн аян дайныг эхлүүлсэн дөрөв дэх Их Хаан Мөнх',
  },
  CAND_012: {
    heroId: 'CAND_012',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XV–XVI зуун · Зургаан Түмэн Монгол (Умард Юань)',
    costumeAndArmorDetail: 'Улаан хялгасан залаат булган эмжээрт төмөр дуулга, ган ялтсан хуяг, алтан шар хоргой дээл, эвэр нум ба оюу шигтгээт илд, ард нь Зургаан Түмний туг',
    facialAndLegendTrait: 'Мандухай сэцэн хатны хамт тархай бутархай Монгол аймгуудыг дахин нэгтгэж Зургаан Түмэн Монголыг захирсан Батмөнх Даян Хаан',
  },
  CAND_013: {
    heroId: 'CAND_013',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XVII зуун (1644–1697) · Зүүнгарын Хаант Улс (Цорос овог · Хар Эрчис, Или, Ховд)',
    costumeAndArmorDetail:
      'Түүхэн хөрөг дээрх Ойрад Зүүнгарын мөнгөлөг бөмбөгөр дуулга малгай (алтан шовх жинс, хар туузтай), бараан хээтэй захтай цагаан саарал хааны дээл, хүзүүний эрхи гинж, зүүн чихний алтан ээмэг, мөрний алтан ялтсан хуяг, ард нь Алтай-Тэнгэр уулс, Зүүнгарын тугт морин цэрэг ба тэмээн их буу',
    facialAndLegendTrait:
      'Зүүнгарын Хаант Улсын анхны хаан Эрдэнийн Галдан бошигт (1644–1697) · «Миний нутгийн газар шорооноос бурхан гуйсан ч бүү өг. Хаан үгүй бол улсын төр самтарна, Халх үгүй бол Монгол минь хагасарна.»',
  },
  CAND_126: {
    heroId: 'CAND_126',
    batchGroup: 'BATCH_1_STEPPE',
    eraAndCiv: 'XIII зуун · Юань Гүрэн (Хөх мөрний гаталгаа)',
    costumeAndArmorDetail: 'Алтан луун мөрөвчтэй Юань гүрний их жанжны ялтсан хуяг, булган захт дуулга, махир илд, ард нь Хөх мөрний байлдааны хөлөг онгоцууд ба чулуу шидэгч',
    facialAndLegendTrait: 'Хубилай хааны их цэргийг ерөнхийлөн захирч Өмнөд Сүн улсыг буулган авсан «Зуун нүдэт» Баарины Баян жанжин',
  },
  CAND_018: {
    heroId: 'CAND_018',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'VI зуун · Византийн Эзэнт Гүрэн (Константинополь)',
    costumeAndArmorDetail: 'Ягаан залаат Византийн дуулга, алтан хайрсан Кливанион хуяг, алтан фибула зүүлтэт пурпур нөмрөг, Спата илд, ард нь Аяа-Софи ба Феодосийн хэрэм',
    facialAndLegendTrait: 'Юстиниан хааны дор Вандал, Остготыг ялж Ромын эзэнт гүрний баруун нутгийг эргүүлэн нэгтгэсэн Византийн их жанжин Велисарий',
  },
  CAND_020: {
    heroId: 'CAND_020',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XI зуун · Норманди / Англи (1066 · Гастингс)',
    costumeAndArmorDetail: 'Хамрын төмөр хамгаалалттай Норман конус дуулга, битүү хөө хуяг (хауберк), Гурван алтан арслант урт бамбай, загалмайт илд, ард нь Норман хөлгүүд',
    facialAndLegendTrait: '1066 онд Гастингсийн тулаанд ялж Английн хаан ширээнд суун Европын түүхийг эргүүлсэн Вильгельм Байлдан Дагуулагч',
  },
  CAND_022: {
    heroId: 'CAND_022',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'МЭӨ I зуун · Фраки / Ромын Бүгд Найрамдах Улс (Везуви уул)',
    costumeAndArmorDetail: 'Олзлогдсон Ромын хүрэл цээж хуяг ба гладиаторын Маника мөр-гарын төмөр хамгаалалт, тасарсан гинж, Фракийн махир Сика илд ба Ромын бүргэдэт туг',
    facialAndLegendTrait: 'Капуагийн гладиаторын сургуулиас бослого дэгдээж Ромын легионуудыг чичрүүлсэн эрх чөлөөний бэлгэ тэмдэг Спартак',
  },
  CAND_028: {
    heroId: 'CAND_028',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: '1815 он · Их Британи (Ватерлоогийн Тулаан)',
    costumeAndArmorDetail: 'Цагаан-улаан өдөт хоёр эвэрт малгай, алтан царсны навчин хатгамалт Британийн фельдмаршалын улаан-хөх мундир, гуулин дуран ба сэлэм',
    facialAndLegendTrait: 'Ватерлоогийн тулаанд Наполеон Бонапартыг эцэслэн ялсан «Төмөр Гүн» Артур Уэлсли Веллингтон',
  },
  CAND_121: {
    heroId: 'CAND_121',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: '1776 он · Америкийн Тусгаар Тогтнолын Дайн (Делавэр мөрөн)',
    costumeAndArmorDetail: 'Алтан эмжээрт гурвалжин Трикорн малгай, Континенталь армийн хөх-шар генералын дүрэмт хувцас, өвлийн нөмрөг, мөнгөн бариулт сэлэм ба газрын зураг',
    facialAndLegendTrait: 'Мөстэй Делавэр мөрнийг гатлан Эх газрын армийг ялалтад хүргэсэн АНУ-ын анхны Ерөнхийлөгч, ерөнхий командлагч Жорж Вашингтон',
  },
  CAND_122: {
    heroId: 'CAND_122',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XIX зуун · Өмнөд Америк (Андын нуруу · Гран Колумби)',
    costumeAndArmorDetail: 'Алтан царсны навчин хээтэй өндөр захт хар хөх генералын мундир, алтан эполет, салхинд дэрвэх улаан нөмрөг, эрдэнийн чулуут алтан бариултай сэлэм',
    facialAndLegendTrait: 'Андын нурууг даван Өмнөд Америкийн зургаан улсыг Испанийн колонийн ноёрхлоос чөлөөлсөн «Чөлөөлөгч» Симон Боливар',
  },
  CAND_037: {
    heroId: 'CAND_037',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'МЭӨ VI–V зуун · Ахеменидын Персийн Эзэнт Гүрэн (Персеполь)',
    costumeAndArmorDetail: 'Номин чулуут алтан Кидарис титэм, далавчит арслан хээтэй ягаан-шар Перс хааны өмсгөл, алтан хайрсан хуяг, бадамлянхуа очирт таяг ба нум, ард нь Персеполь',
    facialAndLegendTrait: 'Ахеменидын эзэнт гүрнийг 20 сатрапад хуваан Хааны Зам ба Персеполийг байгуулсан Хаадын Хаан Дарий I Агуу',
  },
  CAND_045: {
    heroId: 'CAND_045',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XVI зуун · Төмөрийн Улс / Их Моголын Эзэнт Гүрэн (Панипат)',
    costumeAndArmorDetail: 'Цагаан өдөт алтан хээтэй чалма ороосон шовгор дуулга, оюу шигтгээт Чар-Айна тольт хуяг, маргад ногоон торгон дээл, Шамшир илд ба «Бабурнама» судар',
    facialAndLegendTrait: 'Панипатын тулаанд их бууны тактикаар ялж Энэтхэгт Их Моголын Эзэнт Гүрнийг үндэслэсэн Захир ад-Дин Мухаммад Бабур',
  },
  CAND_102: {
    heroId: 'CAND_102',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'МЭӨ IV зуун · Энэтхэгийн Маурийн Эзэнт Гүрэн (Паталипутра)',
    costumeAndArmorDetail: 'Тогосны чимэглэлт эрдэнийн алтан чалма-титэм, алтан хайрсан Маурийн цээж хуяг, сувдан зүүлт, гүргэм шар нөмрөг, Кханда илд ба хуягт байлдааны заанууд',
    facialAndLegendTrait: 'Энэтхэгийн хойгийг анх удаа нэгдсэн нэг эзэнт гүрэнд нэгтгэсэн Маурийн гүрний үндэслэгч Чандрагупта Маурья',
  },
  CAND_106: {
    heroId: 'CAND_106',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XIV зуун · Баруун Африкийн Малигийн Эзэнт Гүрэн (Тимбукту)',
    costumeAndArmorDetail: 'Цэвэр алтан титэм ба хүнд алтан гинжин хүзүүвч, алтан хатгамалт гүн хөх ба улаан торгон өмсгөл, алтан таяг ба цул алтан бөмбөрцөг, ард нь Тимбукту',
    facialAndLegendTrait: 'Тимбукту хотыг эрдэм мэдлэг, худалдааны төв болгосон хүн төрөлхтний түүхэн дэх хамгийн баян эзэн хаан Манса Муса',
  },
  CAND_112: {
    heroId: 'CAND_112',
    batchGroup: 'BATCH_3_DESERT',
    eraAndCiv: 'XVI зуун · Османы Эзэнт Гүрэн (Чалдыран ба Мамлюкийн Аян Дайн)',
    costumeAndArmorDetail: 'Хар дэглий өд, маргад эрдэнийн чимэгт Османы цагаан чалма, алтан хатгамалт улаан хамба кафтан, Дамаск ган цээж хуяг, Килиж сэлэм ба Османы их буунууд',
    facialAndLegendTrait: 'Найман жилийн дотор Османы эзэнт гүрний газар нутгийг гурав дахин тэлж Халифын сэнтийг авсан Султан Селим I Явуз',
  },
  CAND_053: {
    heroId: 'CAND_053',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XVI зуун · Сэнгокү Япон (Каванакажима · Эчигогийн Луу)',
    costumeAndArmorDetail: 'Цагаан лам юүдэн (Токин) дээр өмссөн нар-хавирган саран чимэгт Кабуто дуулга, хар лакадсан Тосэй-гусоку хуяг, цагаан Зимбаори хүрэм, Катана ба «Би» туг',
    facialAndLegendTrait: 'Дайны бурхан Бишамонтэний хувилгаан хэмээгдэж Такеда Шингентэй Каванакажимагийн талд таван удаа тулалдсан «Эчигогийн Луу» Уэсүги Кэнсин',
  },
  CAND_062: {
    heroId: 'CAND_062',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XII зуун · Өмнөд Сүн Гүрэн (Хятад)',
    costumeAndArmorDetail: 'Гарьд далавчит улаан залаатай Сүн дуулга, арслан мөрөвчтэй алтан хайрсан Шаньвэньзя хуяг, улаан нөмрөг, урт Лихуа жад ба Сүн гүрний байлдааны хэнгэрэг',
    facialAndLegendTrait: '«Эх орондоо чин үнэнчээр зүтгэх» тангаргаараа Хятадын түүхэнд үнэнч шударгын бэлгэ тэмдэг болсон Өмнөд Сүнгийн их жанжин Юэ Фэй',
  },
  CAND_063: {
    heroId: 'CAND_063',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'VII–VIII зуун · Тан / Жоу Гүрэн (Чанъаний Дамин Ордон)',
    costumeAndArmorDetail: 'Алтан гарьд шувуун титэм ба хаш, сувдан унжлага, алтан гарьд хатгамалт хар-улаан эзэн хааны ёслолын өмсгөл, духан дээрх улаан Хуадянь цэцэг ба хаш тамга',
    facialAndLegendTrait: 'Хятадын түүхэнд албан ёсоор «Эзэн Хаан» (Хуанди) сэнтийд заларч Жоу гүрнийг тунхагласан цорын ганц эмэгтэй хаан У Цзэтянь',
  },
  CAND_135: {
    heroId: 'CAND_135',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'XIV зуун · Мин Гүрэн (Нанжин Нийслэл)',
    costumeAndArmorDetail: 'Алтан гарьд чимэгт хар далавчит Ушамао хааны малгай, луун мөрөвчтэй алт-ган Мин хуяг, улаан торгон дээл, хаш бариулт Цзянь илд ба Мингийн нар-сарны туг',
    facialAndLegendTrait: 'Тариачин болон сүмийн лам байснаас бослогыг манлайлан Мин эзэнт гүрнийг үндэслэсэн Хунъу Эзэн Хаан Чжу Юаньчжан',
  },
  CAND_139: {
    heroId: 'CAND_139',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'III зуун · Гурван Улсын Вэй / Жинь Улс (Учжангийн Тал)',
    costumeAndArmorDetail: 'Цагаан хаш тээглүүрт хар титэм, хүрэл ялтсан хуяг дээр өмссөн гүн ягаан үүлэн хээт Вэй улсын жанжны өмсгөл, цагаан өдөн дэвүүр ба хүрэл илд',
    facialAndLegendTrait: 'Жугэ Ляны Умардын аян дайныг тогтоон барьж Жинь гүрний суурийг тавьсан Гурван Улсын суут стратегич Сыма И',
  },
  CAND_140: {
    heroId: 'CAND_140',
    batchGroup: 'BATCH_4_EASTERN',
    eraAndCiv: 'III зуун · Гурван Улсын Зүүн У Улс (Улаан Хадны Тулаан · Чиби)',
    costumeAndArmorDetail: 'Алтан бар оройт дуулга-титэм, маргад ногоон ба алтан хайрсан Зүүн У улсын тэнгисийн хуяг, улаан нөмрөг, хаш шигтгээт эртний илд, ард нь шатаж буй Чибигийн флот',
    facialAndLegendTrait: 'Улаан Хадны (Чиби) далайн тулаанд Цао Цаогийн их флотыг шатаан ялж Зүүн У эзэнт гүрнийг байгуулсан Эзэн Хаан Сунь Цюань',
  },
  EXP_041: {
    heroId: 'EXP_041',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVIII зуун · Оросын Эзэнт Гүрэн (Санкт-Петербург ба Балтийн Флот)',
    costumeAndArmorDetail: 'Преображенскийн гвардийн алтан хатгамалт гүн ногоон офицер мундир, Гэгээн Андрейн цэнхэр тууз, ган горжет, гуулин дуран ба сэлэм, ард нь Балтийн тэнгисийн хөлөг онгоц ба их буу',
    facialAndLegendTrait: 'Оросын Эзэнт Гүрэн, Балтийн тэнгисийн флот болон орчин үеийн их бууны армийг үндэслэж Полтавын тулаанд ялсан Эзэн хаан Их Пётр (Пётр I)',
  },
  EXP_042: {
    heroId: 'EXP_042',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVIII зуун · Оросын Эзэнт Гүрний Алтан Үе (Өвлийн Ордон)',
    costumeAndArmorDetail: 'Оросын Эзэнт Гүрний очир эрдэнийн их титэм, үенгийн арьсан эмжээрт алтан хоргой хааны нөмрөг, Гэгээн Андрейн од ба очир эрдэнийн очирт таяг',
    facialAndLegendTrait: 'Оросын Эзэнт Гүрний хил хязгаарыг Хар тэнгис, Крым хүртэл тэлж, соёл шинжлэх ухааны Алтан үеийг цогцлоосон Хатан хаан Их Екатерина (Екатерина II)',
  },
  EXP_043: {
    heroId: 'EXP_043',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVI зуун · Сибирийн Аян Дайн (Иртыш мөрөн · 1582 он)',
    costumeAndArmorDetail: 'IV Иван хааны шагнасан хоёр толгойт бүргэд сийлбэртэй ган хөө хуяг (Бахтерец), үслэг эмжээрт казак малгай, мөрөндөө үүрсэн цахиур буу ба казак сэлэм, ард нь Сибирийн тайга ба Иртыш мөрний завь',
    facialAndLegendTrait: 'Сибирийн ханлигийг буулган авч Уралын нуруунаас дорно зүгт зам нээсэн домогт Казак атаман Ермак Тимофеевич',
  },
  EXP_044: {
    heroId: 'EXP_044',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'X–XII зуун · Киевийн Русь (Былина Туульс)',
    costumeAndArmorDetail: 'Хамрын хамгаалалттай шовх ган Шелом дуулга, Бармица хөө хуяган хүзүүвч, алтан ялтсан Кольчуга хуяг, хүнд төмөр Булава шийдэм ба Киевийн наран сүлдэт бамбай',
    facialAndLegendTrait: 'Киевийн Русийн хил хязгаарыг гучин жил манаж, ард олныг хамгаалсан Оросын баатарлаг туульсын тэргүүн Богатырь Илья Муромец',
  },
  EXP_045: {
    heroId: 'EXP_045',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'X зуун · Киевийн Русь (Днепр мөрөн ба Византийн Аян Дайн)',
    costumeAndArmorDetail: 'Түүхэн сурвалжид тэмдэглэгдсэн хуссан толгой дээрх урт Чуб (Оселедец) гэзэг, бадмаараг ба хоёр сувдтай алтан ээмэг, чонын арьсан нөмрөг, Варяг хайрсан хуяг ба өргөн илд',
    facialAndLegendTrait: 'Дайсандаа «Би та нар луу дайрахаар айсуй!» хэмээн урьдчилан зарлаж Хазарын хаант улсыг бут цохисон Киевийн Русийн дайчин ван Святослав I Игоревич',
  },
  EXP_046: {
    heroId: 'EXP_046',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVI–XVII зуун · Москвагийн Хаант Орос Улс (Улаан Талбай ба Кремль)',
    costumeAndArmorDetail: 'Үслэг эмжээрт улаан хамба малгай, алтан Петлицы товчлууртай урт улаан цэмбэн кафтан, Берендейка дарьныүүрэг, хавирган саран иртэй хүнд Бардиш сүх ба урт Пищаль буу',
    facialAndLegendTrait: 'Хүнд Бардиш сүхээрээ тулгуур хийн Пищаль цахиур буугаар зэрэг галладаг Хаант Оросын байнгын армийн элит Стрелец цэрэг',
  },
  EXP_047: {
    heroId: 'EXP_047',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XIX зуун · Прусс ба Германы Эзэнт Гүрэн (1871 он)',
    costumeAndArmorDetail: 'Пруссийн бүргэд сүлдэт шовх оройт Пикельхаубе дуулга, гялалзсан ган кирасир цээж хуяг, шар захтай Прусс хөх мундир, Төмөр Загалмай одон ба хүнд морин цэргийн сэлэм',
    facialAndLegendTrait: '«Цаг үеийн их асуудлыг төмөр ба цусаар шийдвэрлэнэ» хэмээн Германыг нэгтгэсэн «Төмөр Канцлер» Отто фон Бисмарк',
  },
  EXP_048: {
    heroId: 'EXP_048',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVI зуун · Тюдорын Англи (1588 оны Испанийн Армадын Ялалт)',
    costumeAndArmorDetail: 'Тюдорын сувдан титэм, өндөр цагаан торон зах, сувд ба бадмаараг эрдэнээр чимсэн хар-алтан Армадын хааны даашинз, дэлхийн бөмбөрцөг ба хааны очирт таяг, ард нь Ла-Маншийн далайн тулаан',
    facialAndLegendTrait: 'Тилбери дэх цэргүүддээ «Миний бие сул дорой эмэгтэйнх боловч зүрх сэтгэл минь Английн Хааных!» хэмээн уриалж Испанийн Армадаг бут цохисон Хатан хаан Елизавета I',
  },
  EXP_049: {
    heroId: 'EXP_049',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVI зуун · Испанийн Эзэнт Гүрэн (1519–1521 оны Теночтитлан)',
    costumeAndArmorDetail: 'Улаан өдөн залаатай Испани ган Морион дуулга, алтан хээтэй Толедо ган цээж хуяг, улаан хамба ханцуй ба Толедо рапир илд, ард нь Теночтитланы шаталсан пирамид',
    facialAndLegendTrait: 'Хөлөг онгоцнуудаа живүүлэн ухрах замыг хааж Ацтекийн эзэнт гүрнийг буулган авсан Испанийн конкистадор Эрнан Кортес',
  },
  EXP_050: {
    heroId: 'EXP_050',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XV зуун · Кастиль ба Арагоны Нэгдсэн Испани (1492 он)',
    costumeAndArmorDetail: 'Кастилийн эрдэнийн чулуун алтан титэм, цагаан торгон гивлүүр, алтан хоргой хааны өмсгөл, бадмаараг загалмай ба хааны зарлигийн хуйлмал, ард нь Альгамбра ордон ба Колумбын каравел хөлгүүд',
    facialAndLegendTrait: 'Реконкистаг дуусган Испанийг нэгтгэж, Христофор Колумбын далайн аяллыг ивээн тэтгэж дэлхийн эзэнт гүрний эхийг тавьсан Кастилийн Хатан хаан Изабелла I',
  },
  EXP_051: {
    heroId: 'EXP_051',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XVII зуун · Польш-Литвийн Хамтын Нөхөрлөл (1683 оны Венийн Тулалдаан)',
    costumeAndArmorDetail: 'Хамрын хамгаалалттай Шишак дуулга, ирвэсний арьс нөмөрсөн ган хуяг, нуруундаа бэхэлсэн бүргэдийн цагаан өдөт хос өндөр модон далавч, улаан-цагаан дарцагт урт Копиа жад ба дайны хүлэг',
    facialAndLegendTrait: '1683 оны Венийн бүслэлтийг түүхэн дэх хамгийн том морин цэргийн дайралтаар сэтэлж Европыг аварсан Польшийн Далавчит Гусар',
  },
  EXP_052: {
    heroId: 'EXP_052',
    batchGroup: 'BATCH_2_WESTERN',
    eraAndCiv: 'XIII–XIV зуун · Тевтоны Орден (Балтийн Загалмайтны Аян Дайн)',
    costumeAndArmorDetail: 'Далавчит дуулган чимэгтэй битүү ган Топфхельм их дуулга, хар загалмай (Schwarzes Kreuz) бүхий цагаан өмсгөл, бүтэн хөө ба ялтсан хуяг, загалмайтны хоёр гарын их илд ба бамбай, ард нь Чудь нуурын мөс ба Мариенбург цайз',
    facialAndLegendTrait: 'Прусс, Балтийн эрэгт Мариенбургийн цайзыг сүндэрлүүлж, Александр Невский болон Польш-Литвийн армитай тулалдсан Тевтоны Хөлөг Баатар',
  },
};

function hashCode(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export interface HeroVisualPortraitInput {
  bibleCode: string;
  nameMn: string;
  nameEn: string;
  factionCode: FactionGroupCode;
  rarity: RarityTier;
  roleClassMn: string;
  designBriefEn: string;
}

/**
 * Generates a unique, richly layered painterly SVG portrait (2:3 aspect ratio, 320x480)
 * tailored to each of the 180 characters' faction palette, weapon, headgear, and silhouette.
 */
export function generateBespokeSvgPortraitDataUri(hero: HeroVisualPortraitInput): string {
  const seed = hashCode(`${hero.bibleCode}_${hero.nameEn}`);
  const briefLower = hero.designBriefEn.toLowerCase();
  const roleLower = hero.roleClassMn.toLowerCase();

  // Faction atmospheric color schemes (matching the v2.0 Art Prompt Bible Faction Grading)
  const factionPalettes: Record<
    FactionGroupCode,
    {
      skyTop: string;
      skyMid: string;
      skyHorizon: string;
      rimLight: string;
      armorPrimary: string;
      armorSecondary: string;
      cloakColor: string;
      metalTrim: string;
      accentGlow: string;
    }
  > = {
    STEPPE_LORDS: {
      skyTop: '#0b1528',
      skyMid: '#1e3252',
      skyHorizon: '#d97706',
      rimLight: '#fbbf24',
      armorPrimary: '#27303f',
      armorSecondary: '#4b3621',
      cloakColor: '#1e293b',
      metalTrim: '#f59e0b',
      accentGlow: '#fbbf24',
    },
    WESTERN_CONQUERORS: {
      skyTop: '#1a1215',
      skyMid: '#451a24',
      skyHorizon: '#ea580c',
      rimLight: '#fde047',
      armorPrimary: '#3f3f46',
      armorSecondary: '#78350f',
      cloakColor: '#991b1b',
      metalTrim: '#eab308',
      accentGlow: '#f87171',
    },
    DESERT_LIONS: {
      skyTop: '#081c24',
      skyMid: '#0f3d3e',
      skyHorizon: '#d97706',
      rimLight: '#fcd34d',
      armorPrimary: '#1f2937',
      armorSecondary: '#065f46',
      cloakColor: '#115e59',
      metalTrim: '#f59e0b',
      accentGlow: '#34d399',
    },
    EASTERN_GENERALS: {
      skyTop: '#140c1c',
      skyMid: '#3b0764',
      skyHorizon: '#dc2626',
      rimLight: '#fb923c',
      armorPrimary: '#18181b',
      armorSecondary: '#7f1d1d',
      cloakColor: '#991b1b',
      metalTrim: '#eab308',
      accentGlow: '#f43f5e',
    },
  };

  const pal = factionPalettes[hero.factionCode];

  // Determine character archetype details from brief & role
  const isFemale =
    briefLower.includes('woman') ||
    briefLower.includes('queen') ||
    briefLower.includes('empress') ||
    briefLower.includes('noblewoman') ||
    briefLower.includes('matriarch') ||
    briefLower.includes('princess') ||
    briefLower.includes('she ') ||
    briefLower.includes('her ') ||
    hero.nameMn.includes('Хатан') ||
    hero.nameMn.includes('эзэн хатан') ||
    hero.nameMn.includes('Бөртэ') ||
    hero.nameMn.includes('Мандухай') ||
    hero.nameMn.includes('Сорхугтани') ||
    hero.nameMn.includes('Томирис') ||
    hero.nameMn.includes('Жанна') ||
    hero.nameMn.includes('Клеопатра') ||
    hero.nameMn.includes('Мулан') ||
    hero.nameMn.includes('Томоэ') ||
    hero.nameMn.includes('Будикка') ||
    hero.nameMn.includes('Зенобиа') ||
    hero.nameMn.includes('Хөөлөн');

  const isArcher =
    roleLower.includes('харваач') ||
    briefLower.includes('composite bow') ||
    briefLower.includes('longbow') ||
    briefLower.includes('archer');
  const isGunner =
    roleLower.includes('буу') ||
    roleLower.includes('галт зэвсэг') ||
    briefLower.includes('matchlock') ||
    briefLower.includes('arquebus') ||
    briefLower.includes('teppo') ||
    briefLower.includes('musket');
  const isSpear =
    roleLower.includes('жад') ||
    briefLower.includes('spear') ||
    briefLower.includes('lance') ||
    briefLower.includes('pike') ||
    briefLower.includes('halberd') ||
    briefLower.includes('guandao') ||
    briefLower.includes('yari');
  const isStrategist =
    roleLower.includes('эмч') ||
    roleLower.includes('стратегич') ||
    roleLower.includes('домч') ||
    briefLower.includes('scholar') ||
    briefLower.includes('scroll') ||
    briefLower.includes('map');
  const isShieldTank =
    roleLower.includes('танк') ||
    roleLower.includes('бамбай') ||
    briefLower.includes('shield');
  const isMounted =
    roleLower.includes('морьт') ||
    roleLower.includes('тэмээт') ||
    roleLower.includes('заант');

  // Headgear style
  let headgearSvg = '';
  if (hero.factionCode === 'STEPPE_LORDS') {
    if (isFemale) {
      // Mongol Khatun boqta / noble fur-trimmed crown
      headgearSvg = `
        <path d="M125 148 L135 90 L185 90 L195 148 Z" fill="#991b1b" stroke="${pal.metalTrim}" stroke-width="2.5"/>
        <ellipse cx="160" cy="90" rx="30" ry="9" fill="${pal.metalTrim}"/>
        <path d="M115 152 Q160 135 205 152 L200 168 Q160 156 120 168 Z" fill="#3e2723" stroke="${pal.metalTrim}" stroke-width="1.5"/>
        <circle cx="160" cy="122" r="7" fill="#38bdf8" stroke="${pal.metalTrim}" stroke-width="2"/>
      `;
    } else {
      // Steppe iron-and-fur helmet with finial plume
      headgearSvg = `
        <path d="M160 72 C175 55, 205 62, 212 88 C192 80, 175 82, 160 95 Z" fill="#1e293b" stroke="${pal.rimLight}" stroke-width="1.5"/>
        <path d="M118 158 C118 112, 202 112, 202 158 Z" fill="url(#helmGrad)" stroke="${pal.metalTrim}" stroke-width="2.5"/>
        <line x1="160" y1="92" x2="160" y2="155" stroke="${pal.metalTrim}" stroke-width="3"/>
        <path d="M110 154 Q160 140 210 154 L214 172 Q160 160 106 172 Z" fill="#451a03" stroke="#78350f" stroke-width="1.5"/>
        <path d="M112 170 L102 225 L122 220 L124 170 Z" fill="#334155" stroke="${pal.metalTrim}" stroke-width="1.5"/>
        <path d="M208 170 L218 225 L198 220 L196 170 Z" fill="#334155" stroke="${pal.metalTrim}" stroke-width="1.5"/>
      `;
    }
  } else if (hero.factionCode === 'WESTERN_CONQUERORS') {
    if (briefLower.includes('laurel') || briefLower.includes('caesar') || briefLower.includes('emperor')) {
      // Golden laurel / diadem
      headgearSvg = `
        <path d="M118 158 C118 116, 202 116, 202 158 Z" fill="#334155"/>
        <path d="M114 152 Q160 132 206 152" fill="none" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>
        <circle cx="160" cy="142" r="6" fill="#ef4444" stroke="#facc15" stroke-width="2"/>
      `;
    } else {
      // Classical crested helm or medieval crown/helm
      headgearSvg = `
        <path d="M145 72 Q160 55 188 78 L175 118 L148 118 Z" fill="#dc2626" stroke="${pal.metalTrim}" stroke-width="1.5"/>
        <path d="M116 160 C116 112, 204 112, 204 160 Z" fill="url(#helmGrad)" stroke="${pal.metalTrim}" stroke-width="2.5"/>
        <path d="M114 156 L160 144 L206 156 L202 172 L160 162 L118 172 Z" fill="${pal.metalTrim}"/>
      `;
    }
  } else if (hero.factionCode === 'DESERT_LIONS') {
    // Pointed Turco-Islamic / Mamluk / Persian helmet with mail aventail & turban wrap
    headgearSvg = `
      <path d="M160 76 L146 116 L174 116 Z" fill="url(#helmGrad)" stroke="${pal.metalTrim}" stroke-width="2"/>
      <path d="M118 158 C122 108, 198 108, 202 158 Z" fill="url(#helmGrad)" stroke="${pal.metalTrim}" stroke-width="2.5"/>
      <path d="M112 152 Q160 138 208 152 C214 164, 206 176, 196 174 Q160 160 124 174 C114 176, 106 164, 112 152 Z" fill="#065f46" stroke="${pal.metalTrim}" stroke-width="2"/>
      <rect x="157" y="138" width="6" height="36" rx="2" fill="${pal.metalTrim}"/>
    `;
  } else {
    // Eastern Generals: Sengoku Kabuto crest or Chinese Imperial/General guan crown
    if (briefLower.includes('scholar') || briefLower.includes('strategist') || isStrategist) {
      headgearSvg = `
        <rect x="136" y="96" width="48" height="46" rx="6" fill="#1e293b" stroke="${pal.metalTrim}" stroke-width="2.5"/>
        <path d="M116 144 L204 144 L198 158 L122 158 Z" fill="${pal.metalTrim}"/>
      `;
    } else {
      headgearSvg = `
        <path d="M114 158 C118 112, 202 112, 206 158 Z" fill="url(#helmGrad)" stroke="${pal.metalTrim}" stroke-width="2.5"/>
        <path d="M100 158 L124 218 L136 212 L120 158 Z" fill="#7f1d1d" stroke="${pal.metalTrim}" stroke-width="1.5"/>
        <path d="M220 158 L196 218 L184 212 L200 158 Z" fill="#7f1d1d" stroke="${pal.metalTrim}" stroke-width="1.5"/>
        <path d="M160 132 L112 86 L138 136 L160 144 L182 136 L208 86 Z" fill="${pal.metalTrim}"/>
      `;
    }
  }

  // Weapon / Prop overlay in foreground
  let weaponSvg = '';
  if (isGunner) {
    // Matchlock / Arquebus diagonal barrel
    weaponSvg = `
      <g transform="rotate(-18 82 260)">
        <rect x="68" y="95" width="10" height="230" rx="3" fill="#451a03" stroke="${pal.metalTrim}" stroke-width="2"/>
        <rect x="71" y="70" width="5" height="190" fill="#94a3b8"/>
        <circle cx="84" cy="210" r="9" fill="none" stroke="${pal.metalTrim}" stroke-width="2.5"/>
      </g>
    `;
  } else if (isArcher) {
    // Recurve composite bow arc + arrow
    weaponSvg = `
      <path d="M62 110 C22 195, 28 295, 76 380" fill="none" stroke="${pal.metalTrim}" stroke-width="6" stroke-linecap="round"/>
      <path d="M62 110 C32 195, 38 295, 76 380" fill="none" stroke="#78350f" stroke-width="3"/>
      <line x1="62" y1="110" x2="76" y2="380" stroke="#e2e8f0" stroke-width="1.5" stroke-opacity="0.8"/>
    `;
  } else if (isSpear) {
    // Polearm / Spear / Guandao on right side
    weaponSvg = `
      <line x1="252" y1="58" x2="228" y2="430" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>
      <line x1="252" y1="58" x2="228" y2="430" stroke="${pal.metalTrim}" stroke-width="2"/>
      <path d="M252 42 L268 108 L250 98 L236 108 Z" fill="url(#bladeGrad)" stroke="${pal.rimLight}" stroke-width="1.5"/>
    `;
  } else if (isStrategist) {
    // Bamboo scroll or feather fan in hand
    weaponSvg = `
      <g transform="translate(195, 290) rotate(-12)">
        <rect x="0" y="0" width="66" height="22" rx="8" fill="#fef3c7" stroke="${pal.metalTrim}" stroke-width="2.5"/>
        <line x1="12" y1="0" x2="12" y2="22" stroke="#b45309" stroke-width="2"/>
        <line x1="54" y1="0" x2="54" y2="22" stroke="#b45309" stroke-width="2"/>
      </g>
    `;
  } else {
    // Heroic Sword / Curved Saber across lower foreground
    weaponSvg = `
      <g transform="translate(88, 320) rotate(-25)">
        <path d="M0 0 Q95 -12 185 -32 L175 -14 Q90 2 0 14 Z" fill="url(#bladeGrad)" stroke="#f8fafc" stroke-width="1.5"/>
        <rect x="-36" y="-4" width="38" height="14" rx="4" fill="#78350f" stroke="${pal.metalTrim}" stroke-width="2"/>
        <path d="M-2 -18 L6 -18 L6 26 L-2 26 Z" fill="${pal.metalTrim}"/>
      </g>
    `;
  }

  // Shield if tank
  const shieldSvg = isShieldTank
    ? `
      <path d="M42 250 L118 250 L118 345 C118 385, 80 412, 80 412 C80 412, 42 385, 42 345 Z" fill="${pal.armorSecondary}" stroke="${pal.metalTrim}" stroke-width="4"/>
      <circle cx="80" cy="320" r="16" fill="${pal.metalTrim}"/>
    `
    : '';

  // Facial hair for mature male commanders (varied by hash)
  const hasBeard = !isFemale && seed % 4 !== 0;
  const beardSvg = hasBeard
    ? `<path d="M134 198 Q160 218 186 198 L178 232 Q160 246 142 232 Z" fill="#1e293b" opacity="0.9"/>`
    : '';

  // Distant horizon silhouette (mountains / fortress / banners)
  const bgBannerX = 52 + (seed % 30);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 480" width="320" height="480">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pal.skyTop}"/>
        <stop offset="52%" stop-color="${pal.skyMid}"/>
        <stop offset="85%" stop-color="${pal.skyHorizon}"/>
        <stop offset="100%" stop-color="#090d16"/>
      </linearGradient>
      <radialGradient id="sunGlow" cx="50%" cy="42%" r="48%">
        <stop offset="0%" stop-color="${pal.rimLight}" stop-opacity="0.55"/>
        <stop offset="60%" stop-color="${pal.accentGlow}" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="helmGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#64748b"/>
        <stop offset="50%" stop-color="${pal.armorPrimary}"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <linearGradient id="armorGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pal.armorSecondary}"/>
        <stop offset="55%" stop-color="${pal.armorPrimary}"/>
        <stop offset="100%" stop-color="#090d16"/>
      </linearGradient>
      <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#cbd5e1"/>
        <stop offset="50%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#64748b"/>
      </linearGradient>
      <linearGradient id="bottomScrim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#05070b" stop-opacity="0"/>
        <stop offset="55%" stop-color="#05070b" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="#05070b" stop-opacity="0.96"/>
      </linearGradient>
    </defs>

    <!-- Atmospheric Sky & Sun/Torch Backlight -->
    <rect width="320" height="480" fill="url(#skyGrad)"/>
    <circle cx="160" cy="195" r="145" fill="url(#sunGlow)"/>

    <!-- Distant Period Horizon Silhouette & Battle Standards -->
    <path d="M0 320 L55 265 L110 295 L175 250 L245 288 L320 255 L320 480 L0 480 Z" fill="#0f172a" opacity="0.65"/>
    <line x1="${bgBannerX}" y1="140" x2="${bgBannerX}" y2="320" stroke="${pal.metalTrim}" stroke-width="2" opacity="0.55"/>
    <path d="M${bgBannerX} 145 L${bgBannerX + 34} 156 L${bgBannerX} 172 Z" fill="${pal.cloakColor}" opacity="0.7"/>

    <!-- Heroic Cloak / Mantle -->
    <path d="M62 245 Q160 215 258 245 L288 450 L32 450 Z" fill="${pal.cloakColor}" stroke="${pal.metalTrim}" stroke-width="2"/>

    <!-- Torso & Layered Lamellar / Plate Armor -->
    <path d="M74 248 C96 220, 224 220, 246 248 L266 435 L54 435 Z" fill="url(#armorGrad)" stroke="${pal.metalTrim}" stroke-width="3"/>

    <!-- Pauldrons (Shoulder Armor) with Golden Rim Light -->
    <path d="M52 252 C58 220, 98 220, 114 252 L106 305 L46 292 Z" fill="url(#helmGrad)" stroke="${pal.rimLight}" stroke-width="2.5"/>
    <path d="M268 252 C262 220, 222 220, 206 252 L214 305 L274 292 Z" fill="url(#helmGrad)" stroke="${pal.rimLight}" stroke-width="2.5"/>

    <!-- Chest Emblem / Cultural Medallion -->
    <polygon points="160,248 184,276 160,308 136,276" fill="${pal.armorSecondary}" stroke="${pal.metalTrim}" stroke-width="2.5"/>
    <circle cx="160" cy="278" r="8" fill="${pal.rimLight}"/>

    <!-- Lamellar Armor Scales Detail -->
    <line x1="108" y1="322" x2="212" y2="322" stroke="${pal.metalTrim}" stroke-width="2" stroke-dasharray="12 6"/>
    <line x1="102" y1="344" x2="218" y2="344" stroke="${pal.metalTrim}" stroke-width="2" stroke-dasharray="12 6"/>
    <line x1="96" y1="366" x2="224" y2="366" stroke="${pal.metalTrim}" stroke-width="2" stroke-dasharray="12 6"/>

    <!-- Neck & Sculpted Painterly Head -->
    <rect x="144" y="204" width="32" height="32" rx="6" fill="#b47b56"/>
    <path d="M126 154 C126 124, 194 124, 194 154 L188 202 C184 218, 160 226, 160 226 C160 226, 136 218, 132 202 Z" fill="#d49972" stroke="#7c4a2d" stroke-width="1.5"/>

    <!-- Facial Features (Commanding Brow & Eyes) -->
    <path d="M136 172 L154 175" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    <path d="M184 172 L166 175" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="145" cy="180" rx="4.5" ry="2.5" fill="#0f172a"/>
    <ellipse cx="175" cy="180" rx="4.5" ry="2.5" fill="#0f172a"/>
    <circle cx="146" cy="179" r="1" fill="#ffffff"/>
    <circle cx="176" cy="179" r="1" fill="#ffffff"/>
    <path d="M160 176 L157 193 L163 193" fill="none" stroke="#8c583a" stroke-width="2"/>
    <path d="M148 202 Q160 199 172 202" fill="none" stroke="#5c341d" stroke-width="2.5" stroke-linecap="round"/>

    ${beardSvg}
    ${headgearSvg}
    ${shieldSvg}
    ${weaponSvg}

    <!-- Mounted Silhouette Badge Indicator if Cavalry/Mounted -->
    ${
      isMounted
        ? `<circle cx="272" cy="196" r="16" fill="#090d16" fill-opacity="0.75" stroke="${pal.metalTrim}" stroke-width="1.5"/>
           <text x="272" y="201" text-anchor="middle" fill="${pal.rimLight}" font-family="sans-serif" font-size="11" font-weight="bold">МОРЬТ</text>`
        : ''
    }

    <!-- Subtle Rarity Rim & Bottom UI Scrim -->
    <rect x="0" y="310" width="320" height="170" fill="url(#bottomScrim)"/>
    <text x="160" y="458" text-anchor="middle" fill="${pal.rimLight}" fill-opacity="0.35" font-family="monospace" font-size="10" font-weight="bold" letter-spacing="2">${hero.bibleCode} • ${hero.nameEn.toUpperCase()}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Returns both:
 * 1. `primaryPortraitUrl`: Either the dedicated AI-painted portrait (if one of the 9 flagship heroes)
 *    or the bespoke SVG character portrait (or faction AI-painted reference when in 'painted' mode).
 * 2. `bespokeSvgUrl`: Always the character-specific SVG illustration with their exact gear/faction/code.
 * 3. `factionPaintedRefUrl`: Always one of the 9 high-res AI-painted portraits matching their faction & role.
 * 4. `hasDedicatedAiPainting`: true if this exact character has a dedicated AI-painted `.jpg` asset.
 */
export function resolveHeroPortraitAssets(hero: HeroVisualPortraitInput): {
  bespokeSvgUrl: string;
  factionPaintedRefUrl: string;
  dedicatedAiPortraitUrl?: string;
  hasDedicatedAiPainting: boolean;
} {
  const dedicated = AI_PAINTED_HERO_PORTRAITS[hero.bibleCode];
  const factionList = FACTION_DEFAULT_PAINTED_PORTRAITS[hero.factionCode];
  const idx = hashCode(hero.bibleCode) % factionList.length;
  const factionPaintedRefUrl = dedicated || factionList[idx];
  const bespokeSvgUrl = generateBespokeSvgPortraitDataUri(hero);

  return {
    bespokeSvgUrl,
    factionPaintedRefUrl,
    dedicatedAiPortraitUrl: dedicated,
    hasDedicatedAiPainting: Boolean(dedicated),
  };
}

/**
 * Maps canonical HC001..HC180 IDs to their BibleCode (HC_001..HC_040 or CAND_001..CAND_140).
 */
export function canonicalHcIdToBibleCode(hcId: string): string {
  const cleaned = hcId.trim().toUpperCase();
  if (cleaned.startsWith('HC_')) return cleaned;
  if (cleaned.startsWith('CAND_')) return cleaned;
  const match = cleaned.match(/^HC(\d{3})$/);
  if (!match) return cleaned;
  const num = parseInt(match[1], 10);
  if (num >= 1 && num <= 40) {
    return `HC_${String(num).padStart(3, '0')}`;
  }
  if (num >= 41 && num <= 180) {
    return `CAND_${String(num - 40).padStart(3, '0')}`;
  }
  if (num >= 221 && num <= 272) {
    return `EXP_${String(num - 220).padStart(3, '0')}`;
  }
  return cleaned;
}

/**
 * Resolves the dedicated AI-painted portrait URL for any canonical card ID (HC001..HC180),
 * any of the 40 dedicated Era & Life-Stage Variant cards (HC181..HC220),
 * OR any of the 52 dedicated Combat Class Balance Expansion v8.0 cards (HC221..HC272).
 */
export function resolvePortraitByCanonicalHcId(hcIdOrBaseCardId: string): string {
  const cleaned = hcIdOrBaseCardId.trim().toUpperCase();
  if (ERA_VARIANT_40_PORTRAITS[cleaned]) {
    return ERA_VARIANT_40_PORTRAITS[cleaned];
  }
  if (BALANCE_EXPANSION_40_PORTRAITS[cleaned]) {
    return BALANCE_EXPANSION_40_PORTRAITS[cleaned];
  }
  const bibleCode = canonicalHcIdToBibleCode(cleaned);
  if (BALANCE_EXPANSION_40_PORTRAITS[bibleCode]) {
    return BALANCE_EXPANSION_40_PORTRAITS[bibleCode];
  }
  return AI_PAINTED_HERO_PORTRAITS[bibleCode] || chinggisPortrait;
}


