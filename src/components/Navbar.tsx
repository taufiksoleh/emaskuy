/**
 * Navbar — sticky 64px, bg0/80 + backdrop-blur, bottom hairline (design.md §9).
 * Left: logo + wordmark + LIVE badge. Center: nav links with gold underline
 * (layoutId). Right: live price chip (tick-flash) + currency/unit picker +
 * ID|EN pill + theme.
 * Mobile: bottom navigation bar fixed (gaya trading app modern), five items;
 * About is in the footer there.
 */
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Briefcase, Calculator, Coins, Info, LayoutDashboard, Moon, Newspaper, Sun } from 'lucide-react';
import { useI18n, type Lang } from '@/lib/i18n';
import { useTheme } from '@/hooks/useTheme';
import { useDisplay } from '@/hooks/useDisplay';
import { useGoldPrice, useXauChange } from '@/hooks/useGoldPrice';
import { SLIDE_CLASS, useSlidingIndicator } from '@/hooks/useSlidingIndicator';
import { formatPct } from '@/lib/gold';
import { BRAND_BASE, brandPath, pathFor } from '@/lib/routes';
import { cn, withBase } from '@/lib/utils';
import { DisplayPicker } from './DisplayPicker';
import { SegToggle } from './ui-atoms/SegToggle';

const LINKS = [
  { page: 'home', key: 'nav.dashboard', icon: LayoutDashboard },
  { page: 'prices', key: 'nav.prices', icon: Coins },
  { page: 'analysis', key: 'nav.analysis', icon: Newspaper },
  { page: 'calculator', key: 'nav.calculator', icon: Calculator },
  { page: 'portfolio', key: 'nav.portfolio', icon: Briefcase },
  { page: 'about', key: 'nav.about', icon: Info },
] as const;

/** The price pages have no index: the menu opens Antam, and stays lit on the other brands. */
function linkTo(page: (typeof LINKS)[number]['page'], lang: Lang, pathname: string): string {
  if (page !== 'prices') return pathFor(page, lang);
  return pathname.startsWith(BRAND_BASE[lang]) ? pathname : brandPath('antam', lang);
}

function LivePriceChip() {
  const { lang } = useI18n();
  const d = useDisplay();
  const { gold, status } = useGoldPrice();
  const change = useXauChange(d.currency, d.weight);
  const [flash, setFlash] = useState<'up' | 'down' | null>(null);
  const prevRef = useRef<number | null>(null);
  const price = gold?.price ?? 0;

  useEffect(() => {
    if (prevRef.current !== null && price !== prevRef.current) {
      setFlash(price > prevRef.current ? 'up' : 'down');
      const t = setTimeout(() => setFlash(null), 650);
      return () => clearTimeout(t);
    }
    prevRef.current = price;
  }, [price]);

  if (!gold) return null;
  const display = d.price(price);
  return (
    <div
      className={cn(
        'hidden items-center gap-1.5 rounded-lg border border-hairline bg-bg2 px-2.5 py-1.5 font-mono text-[13px] tabular lg:flex',
        flash === 'up' && 'tick-up',
        flash === 'down' && 'tick-down',
      )}
    >
      <span className="text-gold">{display > 0 ? `${d.approx}${d.format(display)}` : '—'}</span>
      <span style={{ color: change.pct >= 0 ? 'var(--up)' : 'var(--down)' }}>
        {price > 0 && status !== 'offline' ? formatPct(change.pct, lang) : '—'}
      </span>
    </div>
  );
}

export function Navbar() {
  const { lang, setLang, t } = useI18n();
  const { pathname } = useLocation();
  const { ref: topNavRef, box: topBox } = useSlidingIndicator<HTMLElement>('[aria-current="page"]', pathname);
  const { ref: bottomNavRef, box: bottomBox } = useSlidingIndicator<HTMLDivElement>('[aria-current="page"]', pathname);
  const { theme, toggleTheme } = useTheme();
  const { status } = useGoldPrice();

  const statusVariant = status === 'live' ? 'live' : status === 'cached' ? 'cached' : 'offline';
  const themeLabel = theme === 'dark' ? t('theme.toLight') : t('theme.toDark');

  const themeButton = (className?: string) => (
    <button
      onClick={toggleTheme}
      aria-label={themeLabel}
      title={themeLabel}
      className={cn(
        'relative cursor-pointer rounded-lg border border-hairline bg-bg2 p-2 text-t2 transition-colors hover:border-goldline hover:text-gold',
        className,
      )}
    >
      <Sun
        className="theme-icon-swap h-4 w-4"
        data-swap={theme === 'dark' ? 'in' : 'out'}
        aria-hidden
      />
      <Moon
        className="theme-icon-swap absolute inset-0 m-auto h-4 w-4"
        data-swap={theme === 'light' ? 'in' : 'out'}
        aria-hidden
      />
    </button>
  );

  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-hairline bg-bg0/80 backdrop-blur-[12px]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center gap-4 px-4 md:px-6">
          {/* Left: logo + wordmark + status */}
          <Link to={pathFor('home', lang)} className="flex shrink-0 items-center gap-2.5">
            <img src={withBase('/logo.svg')} alt="EmasKuy" className="h-7 w-7" />
            <span className="hidden font-display text-lg font-bold tracking-[-0.02em] text-t1 min-[420px]:inline">
              EmasKuy
            </span>
            <span
              className={cn(
                'label-micro hidden items-center gap-1.5 rounded-full border border-hairline bg-bg2 px-2 py-0.5 sm:inline-flex',
              )}
            >
              <span
                className={cn('h-2 w-2 rounded-full', statusVariant === 'live' && 'status-pulse')}
                style={{
                  backgroundColor:
                    statusVariant === 'live'
                      ? 'var(--up)'
                      : statusVariant === 'cached'
                        ? 'var(--gold)'
                        : 'var(--down)',
                }}
              />
              {statusVariant === 'live'
                ? t('common.live')
                : statusVariant === 'cached'
                  ? t('common.cached')
                  : t('common.offline')}
            </span>
          </Link>

          {/* Center: links */}
          <nav ref={topNavRef} className="relative mx-auto hidden items-center gap-1 lg:flex">
            {topBox && (
              <span
                aria-hidden
                className={cn('absolute -bottom-[13px] left-0 h-0.5 bg-gold', topBox.moved && SLIDE_CLASS)}
                style={{ width: Math.max(0, topBox.w - 24), transform: `translateX(${topBox.x + 12}px)` }}
              />
            )}
            {LINKS.map((l) => (
              <NavLink
                key={l.page}
                to={linkTo(l.page, lang, pathname)}
                end={l.page === 'home'}
                className="relative px-3 py-2 font-display text-sm font-medium text-t2 transition-colors duration-150 hover:text-t1"
              >
                {({ isActive }) => <span className={cn(isActive && 'text-gold')}>{t(l.key)}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Right: price chip + currency/unit + language + theme */}
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <LivePriceChip />
            <DisplayPicker size="sm" />
            <SegToggle
              ariaLabel={t('nav.language')}
              size="sm"
              value={lang}
              onChange={setLang}
              options={[
                { value: 'id', label: 'ID' },
                { value: 'en', label: 'EN' },
              ]}
            />
            {themeButton()}
          </div>
        </div>
      </header>

      {/* Bottom navigation bar — mobile saja (gaya trading app) */}
      <nav
        aria-label={t('nav.main')}
        className="fixed bottom-0 z-50 w-full border-t border-hairline bg-bg1/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-[12px] lg:hidden"
      >
        <div ref={bottomNavRef} className="relative grid grid-cols-5">
          {/* Indikator garis gold di atas ikon menu yang aktif */}
          {bottomBox && (
            <span
              aria-hidden
              className={cn('absolute left-0 top-0 h-0.5 rounded-b-full bg-gold', bottomBox.moved && SLIDE_CLASS)}
              style={{ width: Math.max(0, bottomBox.w - 48), transform: `translateX(${bottomBox.x + 24}px)` }}
            />
          )}
          {LINKS.filter((l) => l.page !== 'about').map((l) => (
            <NavLink
              key={l.page}
              to={linkTo(l.page, lang, pathname)}
              end={l.page === 'home'}
              className={({ isActive }) =>
                cn(
                  'relative flex flex-col items-center gap-1 pb-2 pt-2.5 transition-colors',
                  isActive ? 'text-gold' : 'text-t3 hover:text-t1 active:text-t1',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <l.icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 1.8} aria-hidden />
                  <span className="font-display text-[10px] font-medium leading-none">
                    {t(l.key)}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
