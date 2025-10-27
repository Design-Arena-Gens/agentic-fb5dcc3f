import type { MenuCategory, MenuItem, MenuTag } from "../src/menu";

type MenuSectionProps = {
  category: MenuCategory;
  highlightTags?: MenuTag[];
};

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

const buildTagLabel = (tag: string) => {
  switch (tag) {
    case "signature":
      return "Signature";
    case "seasonal":
      return "Seasonal";
    case "classic":
      return "Classic";
    case "plant-based":
      return "Plant-Based";
    case "caffeinated":
      return "Caffeinated";
    case "caffeine-free":
      return "Caffeine-Free";
    default:
      return tag;
  }
};

const MenuCard = ({ item, isHighlighted }: { item: MenuItem; isHighlighted: boolean }) => (
  <article className={`menu-card${isHighlighted ? " menu-card--highlighted" : ""}`}>
    <div className="menu-card__header">
      <h3>{item.name}</h3>
      <span className="menu-card__price">{formatPrice(item.price)}</span>
    </div>
    <p className="menu-card__description">{item.description}</p>
    <div className="menu-card__meta">
      {item.temperature && <span className="menu-card__temp">{item.temperature}</span>}
      <div className="menu-card__tags">
        {item.tags.map(tag => (
          <span key={tag} className="menu-card__tag">
            {buildTagLabel(tag)}
          </span>
        ))}
      </div>
    </div>
  </article>
);

export const MenuSection = ({ category, highlightTags }: MenuSectionProps) => {
  const tagsToEmphasize = new Set(highlightTags ?? []);
  return (
    <section id={category.id} className="menu-section">
      <div className="menu-section__intro">
        <h2>{category.name}</h2>
        <p>{category.summary}</p>
      </div>
      <div className="menu-section__grid">
        {category.items.map(item => (
          <MenuCard
            key={item.id}
            item={item}
            isHighlighted={item.tags.some(tag => tagsToEmphasize.has(tag))}
          />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
