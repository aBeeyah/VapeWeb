import { ChevronDown, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, SEARCH_CATEGORIES } from '../data/catalog';
import { AppRoute, UserProfile } from '../types';
import { AccountDropdown } from './AccountDropdown';
import { ZVapeLogo } from './ZVapeLogo';

interface HeaderProps {
  currentRoute: AppRoute;
  searchQuery: string;
  selectedCategory: string;
  cartCount: number;
  isLoggedIn: boolean;
  user: UserProfile;
  onSearchQueryChange: (value: string) => void;
  onSelectedCategoryChange: (value: string) => void;
  onSearchSubmit: () => void;
  onNavigate: (route: AppRoute) => void;
  onGoHome: () => void;
  onSelectSection: (sectionId: string) => void;
  onOpenCart: () => void;
  onLogout: () => void;
  onOpenAccountInfo: (tab: 'profile' | 'orders' | 'cancellations') => void;
}

export function Header({
  currentRoute,
  searchQuery,
  selectedCategory,
  cartCount,
  isLoggedIn,
  user,
  onSearchQueryChange,
  onSelectedCategoryChange,
  onSearchSubmit,
  onNavigate,
  onGoHome,
  onSelectSection,
  onOpenCart,
  onLogout,
  onOpenAccountInfo,
}: HeaderProps) {
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [openNavDropdown, setOpenNavDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenNavDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const resolveNavRoute = (label: string): AppRoute | null => {
    const lower = label.toLowerCase();
    if (lower.includes('e-liquid')) return 'e-liquids';
    if (lower.includes('salt')) return 'salt-nicotine';
    if (lower.includes('disposable')) return 'disposables';
    if (lower.includes('clearance')) return 'clearance';
    if (lower.includes('brand')) return 'brands';
    return null;
  };

  const handleNavClick = (label: string, hasDropdown: boolean, filterKey?: string) => {
    const targetRoute = resolveNavRoute(label);
    if (targetRoute) {
      setOpenNavDropdown(null);
      onNavigate(targetRoute);
      return;
    }
    if (hasDropdown) {
      setOpenNavDropdown((prev) => (prev === label ? null : label));
      return;
    }
    setOpenNavDropdown(null);
    if (filterKey && filterKey !== 'all') {
      onSelectSection(filterKey);
    } else {
      onNavigate('clearance');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_0_#e5e7eb]">
      {/* Top Nicotine Warning Bar matching Figma white-framed black strip */}
      <div className="bg-white px-2 pt-1.5 pb-1.5 sm:px-3">
        <div className="flex w-full items-center justify-center bg-black px-4 py-2 text-center">
          <p className="text-[11px] font-semibold tracking-[0.01em] text-white sm:text-[13px]">
            WARNING: This Product Contains Nicotine. Nicotine Is An Addictive Chemical.
          </p>
        </div>
      </div>

      {/* Main Black Header */}
      <div className="bg-black text-white">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:flex-nowrap lg:gap-8">
          {/* Logo */}
          <button
            type="button"
            onClick={onGoHome}
            className="flex shrink-0 cursor-pointer items-center focus:outline-none"
            aria-label="ZVape Home"
          >
            <ZVapeLogo variant="light" className="h-9 w-auto sm:h-11" />
          </button>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="order-3 flex w-full overflow-hidden rounded-[3px] bg-white lg:order-2 lg:max-w-[660px]"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search..."
              className="min-w-0 flex-1 px-4 py-2.5 text-[13.5px] text-[#111827] placeholder-[#6B7280] focus:outline-none"
            />
            <div className="hidden items-center border-l border-gray-200 sm:flex">
              <select
                value={selectedCategory}
                onChange={(e) => onSelectedCategoryChange(e.target.value)}
                aria-label="Search category"
                className="h-full cursor-pointer bg-white px-3 pr-7 text-[13px] font-medium text-[#374151] focus:outline-none"
              >
                {SEARCH_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="flex w-11 shrink-0 cursor-pointer items-center justify-center bg-[#00B8D4] text-white transition-colors hover:bg-[#009FB8]"
              aria-label="Search"
            >
              <Search className="h-4.5 w-4.5 stroke-[2.2]" />
            </button>
          </form>

          {/* Right Account & Cart Cluster */}
          <div className="order-2 flex items-center gap-4 lg:order-3 lg:gap-5">
            {/* Account Block */}
            <div className="relative" ref={accountRef}>
              <div className="flex flex-col items-start text-left leading-tight">
                <div className="flex items-center gap-1 text-[11px] text-[#9CA3AF]">
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="cursor-pointer transition-colors hover:text-[#00B8D4]"
                  >
                    Login
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('signup')}
                    className="cursor-pointer transition-colors hover:text-[#00B8D4]"
                  >
                    Signup
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  className="mt-0.5 cursor-pointer text-[13px] font-semibold text-white transition-colors hover:text-[#00B8D4]"
                  aria-expanded={accountMenuOpen}
                >
                  {isLoggedIn ? user.name : 'My account'}
                </button>
              </div>

              <AccountDropdown
                user={user}
                isOpen={accountMenuOpen}
                onClose={() => setAccountMenuOpen(false)}
                onManageAccount={() => onOpenAccountInfo('profile')}
                onMyOrders={() => onOpenAccountInfo('orders')}
                onMyCancellations={() => onOpenAccountInfo('cancellations')}
                onLogout={onLogout}
              />
            </div>

            {/* Subtle vertical divider */}
            <span className="hidden h-7 w-px bg-white/20 sm:inline-block" aria-hidden="true" />

            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex cursor-pointer items-center justify-center p-1 text-white transition-colors hover:text-[#00B8D4]"
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingCart className="h-6 w-6 stroke-[1.9]" />
              <span className="absolute -right-1.5 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#00B8D4] px-1 text-[10px] font-bold leading-none text-white">
                {cartCount}
              </span>
            </button>

            {/* Mobile nav toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-white/20 text-white lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* White Navigation Bar */}
      <nav ref={navRef} className="border-b border-[#E5E7EB] bg-white" aria-label="Main navigation">
        {/* Desktop nav */}
        <div className="mx-auto hidden max-w-[1320px] items-center justify-center gap-7 px-6 py-3 lg:flex">
          <button
            type="button"
            onClick={onGoHome}
            className={`cursor-pointer border-b-2 pb-0.5 text-[13px] font-semibold transition-colors ${
              currentRoute === 'home'
                ? 'border-[#00B8D4] text-[#00B8D4]'
                : 'border-transparent text-[#111827] hover:text-[#00B8D4]'
            }`}
          >
            Home
          </button>
          {NAV_ITEMS.map((item) => {
            const targetRoute = resolveNavRoute(item.label);
            const isActive = targetRoute !== null && currentRoute === targetRoute;
            return (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  onClick={() => handleNavClick(item.label, item.hasDropdown, item.filterKey)}
                  className={`flex cursor-pointer items-center gap-1 border-b-2 pb-0.5 text-[13px] font-medium transition-colors ${
                    isActive || openNavDropdown === item.label
                      ? 'border-[#00B8D4] text-[#00B8D4]'
                      : 'border-transparent text-[#374151] hover:text-[#00B8D4]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#6B7280] transition-transform duration-150 ${
                        openNavDropdown === item.label ? 'rotate-180 text-[#00B8D4]' : ''
                      }`}
                    />
                  )}
                </button>

                {item.hasDropdown && openNavDropdown === item.label && item.subItems && (
                  <div className="animate-dropdown-in absolute left-0 top-[calc(100%+12px)] z-40 w-52 rounded-md border border-gray-100 bg-white py-2 shadow-lg">
                    {item.subItems.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => {
                          setOpenNavDropdown(null);
                          onNavigate(targetRoute ?? 'e-liquids');
                        }}
                        className="block w-full cursor-pointer px-4 py-2 text-left text-[13px] text-[#374151] transition-colors hover:bg-[#E0F7FA] hover:text-[#009FB8]"
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile nav drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3 lg:hidden">
            <div className="flex flex-col divide-y divide-gray-100">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGoHome();
                }}
                className="flex items-center justify-between py-2.5 text-left text-[14px] font-semibold text-[#00B8D4]"
              >
                <span>Home</span>
              </button>
              {NAV_ITEMS.map((item) => {
                const targetRoute = resolveNavRoute(item.label);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate(targetRoute ?? 'clearance');
                    }}
                    className={`flex items-center justify-between py-2.5 text-left text-[14px] font-medium ${
                      targetRoute && currentRoute === targetRoute
                        ? 'text-[#00B8D4]'
                        : 'text-[#374151]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && <ChevronDown className="h-4 w-4 text-gray-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
