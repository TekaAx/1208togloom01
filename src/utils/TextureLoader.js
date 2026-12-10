const inflightKeys = new Set();

function isSceneReady(scene) {
  const status = scene?.sys?.settings?.status;
  return Boolean(scene?.scene && scene?.sys && (status === 4 || status === 5 || scene.scene.isActive()));
}

export function ensureHeroTextures(scene, cardIds, heroesData, onComplete) {
  if (!scene || !scene.load || !scene.textures) return;

  const heroMap = new Map((heroesData || []).map((h) => [h.card_id, h]));
  const uniqueIds = Array.from(new Set((cardIds || []).filter(Boolean)));
  const queuedKeys = [];
  let waitingOnInflight = false;

  for (const cardId of uniqueIds) {
    if (scene.textures.exists(cardId)) continue;
    if (inflightKeys.has(cardId)) {
      waitingOnInflight = true;
      continue;
    }
    const hero = heroMap.get(cardId);
    if (hero?.portrait) {
      inflightKeys.add(cardId);
      scene.load.image(cardId, hero.portrait);
      queuedKeys.push(cardId);
    }
  }

  if (queuedKeys.length === 0) {
    if (waitingOnInflight && typeof onComplete === 'function' && scene.load.isLoading()) {
      scene.load.once('complete', () => {
        if (isSceneReady(scene)) {
          onComplete();
        }
      });
    }
    return;
  }

  const onFileDone = (key) => {
    inflightKeys.delete(key);
  };
  const onFileErr = (file) => {
    if (file?.key) inflightKeys.delete(file.key);
  };

  scene.load.on('filecomplete', onFileDone);
  scene.load.on('loaderror', onFileErr);
  scene.load.once('complete', () => {
    for (const k of queuedKeys) inflightKeys.delete(k);
    scene.load?.off('filecomplete', onFileDone);
    scene.load?.off('loaderror', onFileErr);
    if (typeof onComplete === 'function' && isSceneReady(scene)) {
      onComplete();
    }
  });
  scene.load.start();
}
