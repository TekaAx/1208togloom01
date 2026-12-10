import Phaser from 'phaser';
import { BattleScene } from './scenes/BattleScene.js';
import { BootScene } from './scenes/BootScene.js';
import { CampaignScene } from './scenes/CampaignScene.js';
import { CollectionScene } from './scenes/CollectionScene.js';
import { InventoryScene } from './scenes/InventoryScene.js';
import { LobbyScene } from './scenes/LobbyScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { ResultScene } from './scenes/ResultScene.js';
import { SilkRoadEventScene } from './scenes/SilkRoadEventScene.js';
import { SummonScene } from './scenes/SummonScene.js';
import { TeamScene } from './scenes/TeamScene.js';
import { GAME_HEIGHT, GAME_WIDTH } from './ui/Theme.js';

export const phaserConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#090b10',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [
    BootScene,
    PreloadScene,
    LobbyScene,
    InventoryScene,
    TeamScene,
    CollectionScene,
    CampaignScene,
    SummonScene,
    SilkRoadEventScene,
    BattleScene,
    ResultScene,
  ],
};
