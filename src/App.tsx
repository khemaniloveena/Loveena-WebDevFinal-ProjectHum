/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CafeShowcaseSection } from './components/CafeShowcaseSection';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuOrderDrawer } from './components/MenuOrderDrawer';
import { NavigationDrawer } from './components/NavigationDrawer';
import { PillarsSection } from './components/PillarsSection';
import { SelectionCarouselSection } from './components/SelectionCarouselSection';
import { SourcingRibbonAndMap } from './components/SourcingRibbonAndMap';
import {
  calculateOrderTotals,
  type BagLineItem,
  type BranchId,
  type MenuItem,
} from './utils/menuLogic';

export default function App() {
  const [activeBranch, setActiveBranch] = useState<BranchId>('bandra');
  const [navOpen, setNavOpen] = useState(false);
  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [menuDrawerTab, setMenuDrawerTab] = useState<'menu' | 'bag'>('menu');
  const [focusedDish, setFocusedDish] = useState<MenuItem | null>(null);
  const [bag, setBag] = useState<BagLineItem[]>([]);

  const { itemCount } = calculateOrderTotals(bag);

  const openMenuDrawer = (openBagTab = false, dish: MenuItem | null = null) => {
    setFocusedDish(dish);
    setMenuDrawerTab(openBagTab ? 'bag' : 'menu');
    setMenuDrawerOpen(true);
  };

  const handleAddToBag = (dish: MenuItem) => {
    setBag((prev) => {
      const existing = prev.find((entry) => entry.item.id === dish.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === dish.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item: dish, quantity: 1 }];
    });
  };

  const handleUpdateQty = (dishId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((entry) =>
          entry.item.id === dishId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleJumpToBranches = () => {
    const el = document.getElementById('branches');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-[#262322]">
      {/* Sweeping Organic Apricot Ribbon SVG behind Hero & Showcase matching BeeVrac */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 1200"
        fill="none"
        className="pointer-events-none absolute top-0 left-1/2 z-0 w-[1440px] max-w-none -translate-x-1/2 opacity-90"
      >
        <path
          d="M1070,-20 C1050,180 1180,290 1010,430 C820,585 450,245 340,420 C240,580 790,560 950,690 C1090,805 680,960 440,1180"
          stroke="#FED6A2"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>

      <Header
        activeBranch={activeBranch}
        bagCount={itemCount}
        onOpenNav={() => setNavOpen(true)}
        onOpenMenuDrawer={(openBagTab) => openMenuDrawer(openBagTab, null)}
      />

      <main>
        <HeroSection onExploreMenu={() => openMenuDrawer(false, null)} />

        <CafeShowcaseSection onExploreMenu={() => openMenuDrawer(false, null)} />

        <SourcingRibbonAndMap onJumpToBranches={handleJumpToBranches} />

        <PillarsSection />

        <SelectionCarouselSection
          onSelectDish={(dish) => openMenuDrawer(false, dish)}
          onAddToBag={handleAddToBag}
          onExploreMenu={() => openMenuDrawer(false, null)}
        />
      </main>

      <FooterSection
        activeBranch={activeBranch}
        onSelectBranch={setActiveBranch}
        onOpenMenuDrawer={() => openMenuDrawer(false, null)}
      />

      <NavigationDrawer
        open={navOpen}
        activeBranch={activeBranch}
        onSelectBranch={setActiveBranch}
        onClose={() => setNavOpen(false)}
        onOpenMenuDrawer={() => openMenuDrawer(false, null)}
      />

      <MenuOrderDrawer
        open={menuDrawerOpen}
        initialTab={menuDrawerTab}
        focusedDish={focusedDish}
        activeBranch={activeBranch}
        bag={bag}
        onSelectBranch={setActiveBranch}
        onAddToBag={handleAddToBag}
        onUpdateQty={handleUpdateQty}
        onClearBag={() => setBag([])}
        onClose={() => setMenuDrawerOpen(false)}
      />
    </div>
  );
}
