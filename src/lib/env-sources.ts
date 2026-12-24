import type { SourceConfig } from './types';

// 沿用旧版 JCHTV 的源标识，避免列表调整后错配用户勾选、观看记录和健康状态。
const BUILTIN_SOURCES: SourceConfig[] = [
  { key: 'zy360', name: '360资源', url: 'https://360zy.com/api.php/provide/vod' },
  { key: 'mdzy', name: '魔都资源', url: 'https://www.mdzyapi.com/api.php/provide/vod' },
  { key: 'zuid', name: '最大资源', url: 'https://api.zuidapi.com/api.php/provide/vod' },
  { key: 'baidu', name: '百度云资源', url: 'https://api.apibdzy.com/api.php/provide/vod' },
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
