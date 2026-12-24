import type { SourceConfig } from './types';

// 沿用旧版 JCHTV 的源标识，避免列表调整后错配用户勾选、观看记录和健康状态。
// 仅默认启用通过探活的 HTTPS 源，其余可在「源管理」中手动勾选。
const BUILTIN_SOURCES: SourceConfig[] = [
  { key: 'dyttzy', name: '电影天堂资源', url: 'http://caiji.dyttzyapi.com/api.php/provide/vod', detail: 'http://caiji.dyttzyapi.com', defaultEnabled: false },
  { key: 'ruyi', name: '如意资源', url: 'https://cj.rycjapi.com/api.php/provide/vod', defaultEnabled: false },
  { key: 'bfzy', name: '暴风资源', url: 'https://bfzyapi.com/api.php/provide/vod', defaultEnabled: false },
  { key: 'tyyszy', name: '天涯资源', url: 'https://tyyszy.com/api.php/provide/vod', defaultEnabled: false },
  { key: 'ffzy', name: '非凡影视', url: 'http://ffzy5.tv/api.php/provide/vod', detail: 'http://ffzy5.tv', defaultEnabled: false },
  { key: 'heimuer', name: '黑木耳', url: 'https://json.heimuer.xyz/api.php/provide/vod', detail: 'https://heimuer.tv', defaultEnabled: false },
  { key: 'zy360', name: '360资源', url: 'https://360zy.com/api.php/provide/vod', defaultEnabled: true },
  { key: 'iqiyi', name: 'iqiyi资源', url: 'https://www.iqiyizyapi.com/api.php/provide/vod', defaultEnabled: false },
  { key: 'wolong', name: '卧龙资源', url: 'https://wolongzyw.com/api.php/provide/vod', defaultEnabled: false },
  { key: 'hwba', name: '华为吧资源', url: 'https://cjhwba.com/api.php/provide/vod', defaultEnabled: false },
  { key: 'jisu', name: '极速资源', url: 'https://jszyapi.com/api.php/provide/vod', detail: 'https://jszyapi.com', defaultEnabled: false },
  { key: 'dbzy', name: '豆瓣资源', url: 'https://dbzy.tv/api.php/provide/vod', defaultEnabled: false },
  { key: 'mozhua', name: '魔爪资源', url: 'https://mozhuazy.com/api.php/provide/vod', defaultEnabled: false },
  { key: 'mdzy', name: '魔都资源', url: 'https://www.mdzyapi.com/api.php/provide/vod', defaultEnabled: true },
  { key: 'zuid', name: '最大资源', url: 'https://api.zuidapi.com/api.php/provide/vod', defaultEnabled: true },
  { key: 'yinghua', name: '樱花资源', url: 'https://m3u8.apiyhzy.com/api.php/provide/vod', defaultEnabled: false },
  { key: 'baidu', name: '百度云资源', url: 'https://api.apibdzy.com/api.php/provide/vod', defaultEnabled: true },
  { key: 'wujin', name: '无尽资源', url: 'https://api.wujinapi.me/api.php/provide/vod', defaultEnabled: false },
  { key: 'wwzy', name: '旺旺短剧', url: 'https://wwzy.tv/api.php/provide/vod', defaultEnabled: false },
  { key: 'ikun', name: 'iKun资源', url: 'https://ikunzyapi.com/api.php/provide/vod', defaultEnabled: false },
];

/**
 * DEFAULT_SOURCES 未设置时使用内置列表；显式配置会整组替换，[] 表示关闭。
 * 格式为 JSON 数组：[{"name":"源名","url":"https://.../api.php/provide/vod","detail":"https://...","isAdult":false}]
 * 解析失败时告警并整体忽略，不影响站点运行。
 */
export function getEnvSources(): SourceConfig[] {
  const raw = process.env.DEFAULT_SOURCES;
  if (!raw || !raw.trim()) return BUILTIN_SOURCES.map((source) => ({ ...source }));
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('必须是 JSON 数组');
    const list: SourceConfig[] = parsed.map((item, i) => {
      if (typeof item !== 'object' || item === null) {
        throw new Error(`第 ${i + 1} 项不是对象`);
      }
      const { name, url, detail, isAdult } = item as Record<string, unknown>;
      if (typeof name !== 'string' || !name.trim()) {
        throw new Error(`第 ${i + 1} 项缺少 name`);
      }
      if (typeof url !== 'string' || !/^https?:\/\//.test(url.trim())) {
        throw new Error(`第 ${i + 1} 项的 url 必须以 http:// 或 https:// 开头`);
      }
      return {
        key: `env_${i}`,
        name: name.trim(),
        url: url.trim().replace(/\/+$/, ''),
        detail: typeof detail === 'string' && detail.trim() ? detail.trim() : undefined,
        isAdult: isAdult === true,
      };
    });
    return list;
  } catch (err) {
    console.warn('[JCHTV] DEFAULT_SOURCES 解析失败，已忽略：', err instanceof Error ? err.message : err);
    return [];
  }
}
