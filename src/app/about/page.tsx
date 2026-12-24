import { Header } from '@/components/header';
import { SiteFooter } from '@/components/site-footer';

export const metadata = { title: '关于我们' };

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-10 space-y-8">
        <section>
          <h1 className="text-xl font-bold text-content mb-3">关于 JCHTV</h1>
          <p className="text-sm text-muted leading-relaxed">
            在 JCHTV 输入片名，即可同时搜索已启用的点播源。你也可以添加直播源，按频道收看节目。
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-content mb-2.5">快捷键</h2>
          <ul className="text-sm text-muted space-y-1.5 list-disc list-inside">
            <li><code className="text-accent">空格</code> 播放 / 暂停</li>
            <li><code className="text-accent">←</code> / <code className="text-accent">→</code> 快退 / 快进 5 秒</li>
            <li><code className="text-accent">↑</code> / <code className="text-accent">↓</code> 音量调节</li>
            <li><code className="text-accent">F</code> 切换全屏</li>
            <li><code className="text-accent">Alt + ←/→</code> 上一集 / 下一集</li>
            <li>移动端长按视频可 3 倍速播放</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-content mb-2.5">隐私与数据</h2>
          <p className="text-sm text-muted leading-relaxed">
            搜索历史和观看进度保存在当前浏览器中。搜索时，JCHTV 会将关键词转发给你启用的点播源。
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-content mb-2.5">免责声明</h2>
          <p className="text-sm text-faint leading-relaxed">
            JCHTV 提供搜索与播放功能，不制作或托管视频。请仅使用有权访问的数据源和内容。
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-content mb-2.5">开源许可</h2>
          <p className="text-sm text-faint leading-relaxed">
            JCHTV 使用 AGPL-3.0-or-later 许可证。
            {process.env.NEXT_PUBLIC_SOURCE_URL && (
              <a className="text-accent" href={process.env.NEXT_PUBLIC_SOURCE_URL}>获取 JCHTV 源代码</a>
            )}
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
