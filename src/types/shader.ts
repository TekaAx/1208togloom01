export type CardFramePresetId =
  | 'legendary-gold'
  | 'royal-obsidian'
  | 'emerald-relic'
  | 'cyber-prism';

export type DebugViewMode =
  | 'final'
  | 'shine-mask'
  | 'alpha-mask'
  | 'uv-projection';

export interface ShaderConfig {
  shineColor: string;
  shineIntensity: number;
  shineInterval: number;
  shineSpeed: number;
  shineAngle: number;
  shineWidth: number;
  shineSoftness: number;
  secondaryRay: number;
  borderOnlyMask: boolean;
  frameThickness: number;
  cardPreset: CardFramePresetId;
  debugView: DebugViewMode;
}

export interface ShaderPreset {
  id: string;
  nameMn: string;
  subtitleMn: string;
  config: Partial<ShaderConfig>;
}

export const DEFAULT_SHADER_CONFIG: ShaderConfig = {
  shineColor: '#FFD54F', // Алтан шаргал (Golden Yellow)
  shineIntensity: 2.4,
  shineInterval: 2.0, // 2 секунд тутамд
  shineSpeed: 2.6,
  shineAngle: 42, // Ташуу өнцөг (Diagonal 42 deg)
  shineWidth: 0.16,
  shineSoftness: 0.09,
  secondaryRay: 0.55,
  borderOnlyMask: true,
  frameThickness: 26,
  cardPreset: 'legendary-gold',
  debugView: 'final',
};

export const SHADER_PRESETS: ShaderPreset[] = [
  {
    id: 'classic-gold-2s',
    nameMn: 'Алтан Шаргал (2 сек)',
    subtitleMn: 'Үндсэн даалгаврын тохиргоо · Ташуу 42°',
    config: {
      shineColor: '#FFD54F',
      shineIntensity: 2.4,
      shineInterval: 2.0,
      shineSpeed: 2.6,
      shineAngle: 42,
      shineWidth: 0.16,
      shineSoftness: 0.09,
      secondaryRay: 0.55,
      cardPreset: 'legendary-gold',
    },
  },
  {
    id: 'imperial-solar',
    nameMn: 'Нарны Цацраг (Хурц Алт)',
    subtitleMn: 'Тод HDR гялбаа · Өргөн зөөлөн урсгал',
    config: {
      shineColor: '#FFAB00',
      shineIntensity: 3.1,
      shineInterval: 2.0,
      shineSpeed: 2.2,
      shineAngle: 35,
      shineWidth: 0.22,
      shineSoftness: 0.12,
      secondaryRay: 0.75,
      cardPreset: 'royal-obsidian',
    },
  },
  {
    id: 'jade-relic',
    nameMn: 'Маргад Эрдэнэ',
    subtitleMn: 'Хурдан гялсхийлт · Нарийн хурц ирмэг',
    config: {
      shineColor: '#69F0AE',
      shineIntensity: 2.5,
      shineInterval: 2.5,
      shineSpeed: 3.4,
      shineAngle: 48,
      shineWidth: 0.12,
      shineSoftness: 0.05,
      secondaryRay: 0.6,
      cardPreset: 'emerald-relic',
    },
  },
  {
    id: 'astral-diamond',
    nameMn: 'Алмаазан Цэнхэр',
    subtitleMn: 'Кристал мөсөн гялбаа · Хоёрдогч туяа өндөр',
    config: {
      shineColor: '#80D8FF',
      shineIntensity: 2.8,
      shineInterval: 1.8,
      shineSpeed: 2.8,
      shineAngle: 135,
      shineWidth: 0.15,
      shineSoftness: 0.07,
      secondaryRay: 0.85,
      cardPreset: 'cyber-prism',
    },
  },
];
