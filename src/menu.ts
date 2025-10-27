export type MenuTag = "signature" | "seasonal" | "classic" | "plant-based" | "caffeinated" | "caffeine-free";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  tags: MenuTag[];
  temperature?: "hot" | "iced" | "either";
};

export type MenuCategory = {
  id: string;
  name: string;
  summary: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "espresso",
    name: "Espresso Creations",
    summary: "Meticulously pulled shots paired with house-made syrups and velvety milk textures.",
    items: [
      {
        id: "luna-latte",
        name: "Luna Latte",
        description: "Double espresso, lavender honey, steamed oat milk, microfoam finish.",
        price: 5.75,
        tags: ["signature", "plant-based", "caffeinated"],
        temperature: "either"
      },
      {
        id: "amber-cortado",
        name: "Amber Cortado",
        description: "Single-origin espresso balanced with burnt sugar syrup and citrus zest.",
        price: 4.5,
        tags: ["signature", "caffeinated"],
        temperature: "hot"
      },
      {
        id: "terra-flat-white",
        name: "Terra Flat White",
        description: "Harmonious blend of two espresso shots, steamed whole milk, cacao mist.",
        price: 4.95,
        tags: ["classic", "caffeinated"],
        temperature: "hot"
      }
    ]
  },
  {
    id: "coldbrew",
    name: "Cold Brew Bar",
    summary: "24-hour brews softly infused with botanicals for crisp, layered refreshment.",
    items: [
      {
        id: "cascade-fizz",
        name: "Cascade Fizz",
        description: "Nitro cold brew, cold smoked vanilla, sparkling tonic, expressed grapefruit.",
        price: 6.25,
        tags: ["signature", "caffeinated"],
        temperature: "iced"
      },
      {
        id: "midnight-mocha",
        name: "Midnight Mocha",
        description: "Chocolate steeped overnight with cold brew, oat cream float, cocoa nib dust.",
        price: 6.0,
        tags: ["plant-based", "caffeinated"],
        temperature: "iced"
      },
      {
        id: "citrine-cold-brew",
        name: "Citrine Cold Brew",
        description: "Cascara syrup, Meyer lemon oleo, cold brew concentrate over craft ice.",
        price: 5.5,
        tags: ["seasonal", "caffeinated"],
        temperature: "iced"
      }
    ]
  },
  {
    id: "tea",
    name: "Tea Atelier",
    summary: "Hand-harvested leaves steeped to order with botanical pairings and house cordials.",
    items: [
      {
        id: "halcyon-chai",
        name: "Halcyon Chai",
        description: "Masala chai, smoked cardamom syrup, steamed almond milk, star anise dust.",
        price: 5.25,
        tags: ["signature", "plant-based", "caffeinated"],
        temperature: "either"
      },
      {
        id: "zen-jasmine",
        name: "Zen Jasmine Cold Tea",
        description: "Jasmine green tea, cucumber cordial, mint, clarified citrus, pebble ice.",
        price: 4.95,
        tags: ["seasonal", "caffeinated"],
        temperature: "iced"
      },
      {
        id: "amber-rooibos",
        name: "Amber Rooibos Latte",
        description: "Vanilla bean infused rooibos, steamed coconut milk, roasted barley crumble.",
        price: 4.75,
        tags: ["plant-based", "caffeine-free"],
        temperature: "hot"
      }
    ]
  },
  {
    id: "bakeshop",
    name: "Bakehouse",
    summary: "Daily baked pastries spotlighting seasonal produce and our sourdough heritage.",
    items: [
      {
        id: "copper-danish",
        name: "Copper Pear Danish",
        description: "Brown butter laminated dough, mulled pear compote, mascarpone ribbon.",
        price: 4.25,
        tags: ["seasonal"]
      },
      {
        id: "charcoal-croissant",
        name: "Charcoal Almond Croissant",
        description: "Black sesame frangipane, toasted almond shards, citrus sugar dusting.",
        price: 4.1,
        tags: ["signature"]
      },
      {
        id: "solstice-tart",
        name: "Solstice Tart",
        description: "Citrus custard, candied hibiscus, pistachio sable crust.",
        price: 4.95,
        tags: ["seasonal"]
      }
    ]
  }
];
