import Artplayer from 'artplayer';

Artplayer.LOG_VERSION = false;
export { Artplayer };

export function createPlayer(options: ConstructorParameters<typeof Artplayer>[0]) {
  const player = new Artplayer(options);
  // 桌面端右键菜单默认包含带当前播放地址的外链；移动端没有该菜单项。
  if (player.contextmenu.version) player.contextmenu.remove('version');
  return player;
}
