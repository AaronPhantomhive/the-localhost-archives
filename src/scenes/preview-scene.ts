// Phaser 只在浏览器内按需加载，避免静态构建访问 window/document。
export async function mountPreview(host: HTMLElement, onReady: () => void) {
  const { default: Phaser } = await import('phaser');

  class PreviewScene extends Phaser.Scene {
    create() {
      const graphics = this.add.graphics();
      graphics.fillStyle(0x142a35);
      graphics.fillRect(0, 0, 960, 540);
      graphics.fillStyle(0x0d1720);
      graphics.fillRect(0, 390, 960, 150);
      graphics.lineStyle(2, 0x3b8d91);
      graphics.strokeRect(320, 145, 320, 190);
      graphics.fillStyle(0xf2b95e);
      graphics.fillCircle(480, 240, 9);
      graphics.lineStyle(4, 0xd6c59b);
      graphics.lineBetween(230, 360, 730, 360);
      onReady();
    }
  }

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: host,
    width: 960,
    height: 540,
    backgroundColor: '#142a35',
    banner: false,
    audio: { noAudio: true },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: PreviewScene,
  });

  return () => game.destroy(true);
}
