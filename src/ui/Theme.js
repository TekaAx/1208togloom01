export const GAME_WIDTH = 450;
export const GAME_HEIGHT = 800;

export const COLORS = {
  bgDeep: 0x090b10,
  bgPanel: 0x131722,
  bgCard: 0x1a2030,
  bgCardHover: 0x242c40,
  ironBorder: 0x334155,
  gold: 0xd4a84b,
  goldBright: 0xf5cf72,
  goldDark: 0x7a5c1e,
  crimson: 0xdc2626,
  crimsonLight: 0xf87171,
  azure: 0x3b82f6,
  emerald: 0x10b981,
  textPrimary: '#f8fafc',
  textGold: '#f5cf72',
  textMuted: '#94a3b8',
};

export const RARITY_STYLE = {
  D: { hex: 0x64748b, text: '#cbd5e1', label: 'D' },
  C: { hex: 0x10b981, text: '#34d399', label: 'C' },
  B: { hex: 0x0ea5e9, text: '#38bdf8', label: 'B' },
  A: { hex: 0xa855f7, text: '#c084fc', label: 'A' },
  S: { hex: 0xf59e0b, text: '#fbbf24', label: 'S' },
  SS: { hex: 0xef4444, text: '#fca5a5', label: 'SS' },
};

export const CLASS_STYLE = {
  Tank: {
    short: 'TNK',
    mn: 'Хамгаалагч',
    hex: 0x3b82f6,
    iconKey: 'class_icon_Tank',
    iconUrl: '/assets/aistudio/class_guardian_shield_44fbb9e5.png',
  },
  Swordsman: {
    short: 'SWD',
    mn: 'Илдчин',
    hex: 0xef4444,
    iconKey: 'class_icon_Swordsman',
    iconUrl: '/assets/aistudio/class_swordsman_blades_09c58592.png',
  },
  Spearman: {
    short: 'SPR',
    mn: 'Жадчин',
    hex: 0xf97316,
    iconKey: 'class_icon_Spearman',
    iconUrl: '/assets/aistudio/class_spear_phalanx_313b387e.png',
  },
  Cavalry: {
    short: 'CAV',
    mn: 'Морьт',
    hex: 0xeab308,
    iconKey: 'class_icon_Cavalry',
    iconUrl: '/assets/aistudio/class_cavalry_horse_96dab80b.png',
  },
  Archer: {
    short: 'ARC',
    mn: 'Харваач',
    hex: 0x22c55e,
    iconKey: 'class_icon_Archer',
    iconUrl: '/assets/aistudio/class_archer_bow_34e0df44.png',
  },
  Strategist: {
    short: 'STR',
    mn: 'Стратегич',
    hex: 0x8b5cf6,
    iconKey: 'class_icon_Strategist',
    iconUrl: '/assets/aistudio/class_strategist_scroll_912872f0.png',
  },
  Healer: {
    short: 'HLR',
    mn: 'Эмч',
    hex: 0x14b8a6,
    iconKey: 'class_icon_Healer',
    iconUrl: '/assets/aistudio/class_healer_chalice_acf7f009.png',
  },
  Support: {
    short: 'SUP',
    mn: 'Дэмжигч',
    hex: 0xec4899,
    iconKey: 'class_icon_Support',
    iconUrl: '/assets/aistudio/class_siege_artillery_cannon_95355fcd.png',
  },
  Assassin: {
    short: 'ASN',
    mn: 'Туршуул',
    hex: 0x64748b,
    iconKey: 'class_icon_Assassin',
    iconUrl: '/assets/aistudio/class_assassin_dagger_e94a29d6.png',
  },
};

export function createClassIcon(scene, combatClass, x, y, size = 24) {
  const cls = CLASS_STYLE[combatClass] || CLASS_STYLE.Swordsman;
  if (scene.textures?.exists(cls.iconKey)) {
    return scene.add.image(x, y, cls.iconKey).setOrigin(0.5).setDisplaySize(size, size);
  }
  const container = scene.add.container(x, y);
  const bg = scene.add.graphics();
  bg.fillStyle(cls.hex, 0.92);
  bg.fillCircle(0, 0, size / 2);
  const txt = scene.add
    .text(0, 0, cls.short, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '8px',
      fontStyle: 'bold',
      color: '#090b10',
    })
    .setOrigin(0.5);
  container.add([bg, txt]);
  return container;
}

export function createPanel(scene, x, y, width, height, opts = {}) {
  const {
    fillColor = COLORS.bgPanel,
    fillAlpha = 0.96,
    borderColor = COLORS.goldDark,
    borderWidth = 1.5,
    radius = 10,
  } = opts;

  const g = scene.add.graphics();
  g.fillStyle(fillColor, fillAlpha);
  g.fillRoundedRect(x, y, width, height, radius);
  if (borderWidth > 0) {
    g.lineStyle(borderWidth, borderColor, 0.9);
    g.strokeRoundedRect(x, y, width, height, radius);
  }
  return g;
}

export function createButton(scene, x, y, width, height, label, onClick, opts = {}) {
  const {
    fillColor = 0x1f2637,
    hoverColor = 0x2b344a,
    borderColor = COLORS.gold,
    textColor = COLORS.textGold,
    fontSize = '14px',
    fontFamily = '"Plus Jakarta Sans", sans-serif',
    radius = 8,
    disabled = false,
  } = opts;

  let currentDisabled = Boolean(disabled);
  const container = scene.add.container(x, y);
  const bg = scene.add.graphics();

  const drawBg = (color, alpha = 1) => {
    bg.clear();
    bg.fillStyle(color, alpha);
    bg.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
    bg.lineStyle(1.5, currentDisabled ? 0x334155 : borderColor, currentDisabled ? 0.45 : 0.95);
    bg.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);
  };

  drawBg(currentDisabled ? 0x111520 : fillColor, currentDisabled ? 0.65 : 1);

  const txt = scene.add
    .text(0, 0, label, {
      fontFamily,
      fontSize,
      fontStyle: 'bold',
      color: currentDisabled ? '#64748b' : textColor,
      align: 'center',
    })
    .setOrigin(0.5);

  container.add([bg, txt]);
  container.setSize(width, height);

  container.on('pointerover', () => {
    if (currentDisabled) return;
    drawBg(hoverColor, 1);
    container.setScale(1.02);
  });
  container.on('pointerout', () => {
    if (currentDisabled) return;
    drawBg(fillColor, 1);
    container.setScale(1);
  });
  container.on('pointerdown', () => {
    if (currentDisabled) return;
    container.setScale(0.97);
  });
  container.on('pointerup', () => {
    if (currentDisabled) return;
    container.setScale(1.02);
    if (typeof onClick === 'function') onClick();
  });

  if (!currentDisabled) {
    container.setInteractive({ useHandCursor: true });
  }

  container.setButtonState = ({ newLabel, isDisabled } = {}) => {
    if (typeof newLabel === 'string') {
      txt.setText(newLabel);
    }
    if (typeof isDisabled === 'boolean') {
      currentDisabled = isDisabled;
      if (isDisabled) {
        container.disableInteractive();
        container.setScale(1);
        drawBg(0x111520, 0.65);
        txt.setColor('#64748b');
      } else {
        container.setInteractive({ useHandCursor: true });
        drawBg(fillColor, 1);
        txt.setColor(textColor);
      }
    }
  };

  return container;
}

export function createCroppedPortrait(scene, textureKey, x, y, targetW, targetH) {
  const safeKey = scene.textures.exists(textureKey) ? textureKey : 'card_fallback';
  const img = scene.add.image(x, y, safeKey).setOrigin(0.5);

  const tex = scene.textures.get(safeKey);
  const src = tex?.getSourceImage();
  if (src && src.width && src.height) {
    const srcRatio = src.width / src.height;
    const dstRatio = targetW / targetH;
    let cropW = src.width;
    let cropH = src.height;
    let cropX = 0;
    let cropY = 0;

    if (srcRatio > dstRatio) {
      cropW = Math.round(src.height * dstRatio);
      cropX = Math.round((src.width - cropW) / 2);
    } else {
      cropH = Math.round(src.width / dstRatio);
      cropY = Math.round((src.height - cropH) * 0.16); // frame upper-body / head cleanly
    }

    const dispW = targetW * (src.width / cropW);
    const dispH = targetH * (src.height / cropH);
    const offsetX = ((cropX + cropW * 0.5) / src.width - 0.5) * dispW;
    const offsetY = ((cropY + cropH * 0.5) / src.height - 0.5) * dispH;

    img.setCrop(cropX, cropY, cropW, cropH);
    img.setDisplaySize(dispW, dispH);
    img.setPosition(x - offsetX, y - offsetY);
  } else {
    img.setDisplaySize(targetW, targetH);
  }
  return img;
}
