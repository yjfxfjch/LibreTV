import { afterEach, describe, expect, it, vi } from 'vitest';
import { GET as getProxy } from '@/app/api/proxy/route';
import { GET as getLegacyProxy } from '@/app/api/proxy/[url]/route';
import { GET as getStream } from '@/app/api/live/stream/route';
import { GET as getLegacyStream } from '@/app/api/live/stream/[url]/route';
import { GET as getStatus } from '@/app/api/status/route';
import { POST as login } from '@/app/api/auth/route';
import { clearRateLimit } from './auth';
import { normalizeDownloadSettings } from './download-settings';
import { buildImageCandidates } from './utils';

const image = 'https://img1.doubanio.com/pic.jpg';
const live = 'https://media.example.com/live.m3u8';
const request = (url: string) => new Request('https://local.test/?url=' + encodeURIComponent(url));
const context = (url: string) => ({ params: Promise.resolve({ url: encodeURIComponent(url) }) });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('部署模式', () => {
  it.each(['VERCEL', 'JCHTV_VERCEL_MODE'])('%s=1：拒绝新旧代理路径，包括免登录封面', async (key) => {
    vi.stubEnv(key, '1');
    vi.stubEnv('DEFAULT_IMAGE_MODE', 'proxy');
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    const responses = await Promise.all([
      getProxy(request(image)), getLegacyProxy(request(image), context(image)),
      getStream(request(live)), getLegacyStream(request(live), context(live)),
    ]);
    for (const response of responses) expect(response.status).toBe(403);
    expect(fetchSpy).not.toHaveBeenCalled();
    const status = await getStatus(request(image));
    expect(await status.json()).toMatchObject({ mediaProxyEnabled: false, defaultImageMode: 'direct' });
    for (const mode of ['direct', 'proxy', 'custom'] as const) {
      expect(buildImageCandidates(image, mode, '/api/proxy?url=')).toEqual([image]);
    }
    expect(normalizeDownloadSettings({ proxy: true }).proxy).toBe(false);
  });

  it('自托管保留代理选项，接口继续要求登录', async () => {
    vi.stubEnv('VERCEL', '0');
    vi.stubEnv('JCHTV_VERCEL_MODE', '0');
    vi.stubEnv('PASSWORD', 'test-only');
    expect((await getProxy(request(live))).status).toBe(401);
    expect((await getStream(request(live))).status).toBe(401);
    expect(buildImageCandidates(image, 'proxy', '')[0]).toMatch(/^\/api\/proxy\?/);
    expect(normalizeDownloadSettings({ proxy: true }).proxy).toBe(true);
  });

  it('平台登录限流优先使用平台提供的地址', async () => {
    vi.stubEnv('VERCEL', '1');
    vi.stubEnv('PASSWORD', 'test-only');
    const ip = '192.0.2.2';
    try {
      for (let i = 0; i < 11; i++) {
        const response = await login(new Request('https://local.test/api/auth', {
          method: 'POST',
          headers: { 'x-vercel-forwarded-for': ip, 'x-forwarded-for': '192.0.2.' + (20 + i) },
          body: JSON.stringify({ password: 'wrong' }),
        }));
        expect(response.status).toBe(i < 10 ? 401 : 429);
      }
    } finally {
      clearRateLimit(ip);
    }
  });
});
