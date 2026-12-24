import { describe, expect, it } from 'vitest';
import { readConfig } from './db';
import { PERSIST_KEY } from './persist-storage';

describe('JCHTV 配置导入', () => {
  it('识别新版与历史备份的设置键', () => {
    const settings = JSON.stringify({ state: { selectedKeys: ['custom_1'] } });
    for (const [name, key] of [['JCHTV-Settings', PERSIST_KEY], ['LibreTV-Settings', 'libretv-settings']]) {
      const backup = JSON.stringify({ name, data: { [key]: settings } });
      expect(readConfig(backup)[PERSIST_KEY]).toBe(settings);
    }
  });

  it('静态版只迁移自定义源，保留原编号和勾选状态', () => {
    const data = {
      customAPIs: JSON.stringify([{ url: '' }, { url: 'https://example.com/api/' }, { url: 'https://example.com/b' }]),
      selectedAPIs: JSON.stringify(['builtin', 'custom_1']),
      viewingHistory: '[]',
    };
    const result = readConfig(JSON.stringify({ name: 'LibreTV-Settings', data }));
    const { state } = JSON.parse(result[PERSIST_KEY] as string);
    expect(state.customAPIs.map((s: { key: string }) => s.key)).toEqual(['custom_1', 'custom_2']);
    expect(state.selectedKeys).toEqual(['custom_1']);
    expect(result.viewingHistory).toBe('[]');
  });

  it('拒绝把订阅列表当作配置文件导入', () => {
    expect(() => readConfig('{"name":"JCHTV-SourceList"}')).toThrow('不是 JCHTV 的配置文件');
  });
});
