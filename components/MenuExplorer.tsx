'use client';

import { useEffect, useMemo, useState } from "react";
import type { MenuCategory, MenuItem, MenuTag } from "../src/menu";

type FilterOption = {
  id: string;
  label: string;
  tag?: MenuTag;
};

const filterOptions: FilterOption[] = [
  { id: "all", label: "All Items" },
  { id: "signature", label: "Signature", tag: "signature" },
  { id: "seasonal", label: "Seasonal", tag: "seasonal" },
  { id: "plant-based", label: "Plant-Based", tag: "plant-based" },
  { id: "caffeine-free", label: "Caffeine-Free", tag: "caffeine-free" }
];

const temperatureOptions = [
  { id: "any", label: "Any temperature" },
  { id: "hot", label: "Hot" },
  { id: "iced", label: "Iced" }
] as const;

type TemperatureOption = (typeof temperatureOptions)[number]["id"];

type MenuExplorerProps = {
  categories: MenuCategory[];
  onHighlightsChange?: (tags: MenuTag[]) => void;
};

const matchesFilters = (item: MenuItem, selectedTag?: MenuTag, temperature?: TemperatureOption) => {
  const tagMatch = selectedTag ? item.tags.includes(selectedTag) : true;
  const temperatureMatch =
    temperature && temperature !== "any"
      ? item.temperature === temperature || item.temperature === "either"
      : true;
  return tagMatch && temperatureMatch;
};

export const MenuExplorer = ({ categories, onHighlightsChange }: MenuExplorerProps) => {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>(filterOptions[0]);
  const [selectedTemperature, setSelectedTemperature] = useState<TemperatureOption>("any");

  const highlights = useMemo(() => {
    const activeTags: MenuTag[] = [];
    if (selectedFilter.tag) {
      activeTags.push(selectedFilter.tag);
    }
    return activeTags;
  }, [selectedFilter]);

  const filteredItems = useMemo(() => {
    return categories.flatMap(category =>
      category.items.filter(item => matchesFilters(item, selectedFilter.tag, selectedTemperature))
    );
  }, [categories, selectedFilter.tag, selectedTemperature]);

  useEffect(() => {
    if (onHighlightsChange) {
      onHighlightsChange(highlights);
    }
  }, [highlights, onHighlightsChange]);

  return (
    <section className="explorer">
      <header className="explorer__header">
        <div>
          <p className="explorer__eyebrow">Curated pairings</p>
          <h2>Find your perfect pour</h2>
        </div>
        <p className="explorer__lead">
          Filter the menu to surface specialties, seasonal pours, or caffeine-free delights. Pair
          drinks with pastries that share the same highlights.
        </p>
      </header>
      <div className="explorer__controls">
        <div className="explorer__filter-group">
          {filterOptions.map(option => (
            <button
              key={option.id}
              type="button"
              className={`explorer__chip${
                selectedFilter.id === option.id ? " explorer__chip--active" : ""
              }`}
              onClick={() => setSelectedFilter(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="explorer__temperature">
          <label htmlFor="temperature">Temperature</label>
          <select
            id="temperature"
            value={selectedTemperature}
            onChange={event => setSelectedTemperature(event.target.value as TemperatureOption)}
          >
            {temperatureOptions.map(option => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="explorer__results">
        {filteredItems.length ? (
          filteredItems.map(item => (
            <div key={item.id} className="explorer__result-card">
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
              <span className="explorer__result-price">${item.price.toFixed(2)}</span>
            </div>
          ))
        ) : (
          <p className="explorer__empty">No items match your filters right now.</p>
        )}
      </div>
    </section>
  );
};

export default MenuExplorer;
