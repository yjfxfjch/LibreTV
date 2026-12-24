'use client';

import { useAuth } from '@/components/auth';

export function SiteFooter() {
  const { version } = useAuth();
  return (
    <footer className="border-t border-line py-4">
      <p className="text-center text-xs text-faint">
        © {new Date().getFullYear()} JCHTV{version ? ` v${version}` : ''} · 自由观影，畅享精彩
      </p>
    </footer>
  );
}
