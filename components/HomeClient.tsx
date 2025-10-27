'use client';

import { useMemo, useState } from "react";
import type { MenuCategory, MenuTag } from "../src/menu";
import { MenuExplorer } from "./MenuExplorer";
import { MenuSection } from "./MenuSection";

type HomeClientProps = {
  categories: MenuCategory[];
};

export const HomeClient = ({ categories }: HomeClientProps) => {
  const [highlightTags, setHighlightTags] = useState<MenuTag[]>([]);

  const heroCategory = categories.at(0);
  const featuredItem = heroCategory?.items[0];

  const navLinks = useMemo(
    () =>
      categories.map(category => ({
        id: category.id,
        name: category.name
      })),
    [categories]
  );

  return (
    <>
      <header className="hero">
        <div className="hero__copy">
          <p className="hero__eyebrow">Third-wave coffee studio</p>
          <h1>Morning Rituals Reimagined</h1>
          <p className="hero__lead">
            Slow-crafted beverages and artisanal pastries designed to elevate every daily ritual.
            Explore our seasonal expressions and signature pairings below.
          </p>
          <nav className="hero__nav" aria-label="Menu shortcuts">
            {navLinks.map(link => (
              <a key={link.id} href={`#${link.id}`}>
                {link.name}
              </a>
            ))}
          </nav>
        </div>
        {featuredItem ? (
          <div className="hero__feature">
            <div className="hero__feature-card">
              <p className="hero__feature-label">Barista&apos;s pick</p>
              <h2>{featuredItem.name}</h2>
              <p>{featuredItem.description}</p>
              <span className="hero__feature-price">${featuredItem.price.toFixed(2)}</span>
            </div>
          </div>
        ) : null}
      </header>

      <MenuExplorer categories={categories} onHighlightsChange={setHighlightTags} />

      <div className="menu">
        {categories.map(category => (
          <MenuSection key={category.id} category={category} highlightTags={highlightTags} />
        ))}
      </div>

      <footer className="footer">
        <div>
          <p className="footer__title">Visit the roastery</p>
          <p>712 Market Street · Daily 7a — 6p</p>
        </div>
        <div className="footer__cta">
          <a href="mailto:hello@ritualgrounds.co">hello@ritualgrounds.co</a>
          <span>Wholesale inquiries welcome</span>
        </div>
      </footer>
    </>
  );
};

export default HomeClient;
