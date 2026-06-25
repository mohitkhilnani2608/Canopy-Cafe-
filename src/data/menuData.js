export const menuCategories = [
  { id: 'coffee', label: '☕ Coffee' },
  { id: 'signature', label: '🍹 Signature Drinks' },
  { id: 'mocktails', label: '🥤 Mocktails' },
  { id: 'tea', label: '🍵 Tea' },
  { id: 'desserts', label: '🍰 Desserts' },
  { id: 'pizza', label: '🍕 Pizza' },
  { id: 'pasta', label: '🍝 Pasta' },
  { id: 'bowls', label: '🥗 Healthy Bowls' },
  { id: 'sandwiches', label: '🥪 Sandwiches' },
  { id: 'bakery', label: '🥐 Bakery' },
  { id: 'burgers', label: '🍔 Gourmet Burgers' },
  { id: 'breakfast', label: '🍳 Breakfast' },
  { id: 'icecream', label: '🍨 Ice Cream' },
];

export const menuItems = [
  // COFFEE
  {
    id: 'c1',
    category: 'coffee',
    name: 'Golden Hour Latte',
    price: '$7.50',
    description: 'Espresso infused with house-made turmeric syrup, micro-foamed oat milk, and a dusting of local gold leaf.',
    ingredients: ['Single-origin Espresso', 'Oat Milk', 'Turmeric', 'Maple Syrup', 'Edible Gold Leaf'],
    calories: 140,
    popularity: 98,
    pairing: 'Pistachio Cardamom Bun',
    chefNotes: 'The warmth of turmeric balances the rich caramel profile of our single-origin Ethiopian beans.',
    prepProcess: 'Double shot extracted at 93°C, milk steamed to 62°C, dusted with fine edible gold via stencil.',
    nutrition: { carbs: '18g', protein: '3g', fat: '4.5g', fiber: '1g' },
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Clara M.', rating: 5, comment: 'Tastes like a warm hug. Absolutely stunning decoration.' },
      { author: 'David L.', rating: 5, comment: 'Best latte in the city, hands down!' }
    ]
  },
  {
    id: 'c2',
    category: 'coffee',
    name: 'Forest Moss Macchiato',
    price: '$6.50',
    description: 'Rich ristretto shots layered over cold milk and a vibrant pandan leaf infusion.',
    ingredients: ['Ristretto Espresso', 'Organic Milk', 'Pandan Leaf Syrup', 'Vanilla Cream'],
    calories: 120,
    popularity: 92,
    pairing: 'Pistachio Cardamom Bun',
    chefNotes: 'Pandan provides an earthy, vanilla-like aroma that complements dark roasted blends.',
    prepProcess: 'Cold pandan-steamed milk poured, layered with two slow shots of espresso ristretto.',
    nutrition: { carbs: '12g', protein: '4g', fat: '3g', fiber: '0g' },
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Jonas K.', rating: 4, comment: 'Very interesting earthy flavor. Worth trying!' }
    ]
  },

  // SIGNATURE DRINKS
  {
    id: 's1',
    category: 'signature',
    name: 'Moss & Tonic',
    price: '$12.00',
    description: 'Seedlip Spice non-alcoholic distillate, elderflower tonic, spirulina moss extract, and botanical bitters.',
    ingredients: ['Seedlip Spice', 'Elderflower Tonic', 'Spirulina', 'Rosemary Spray', 'Cucumber Ribbon'],
    calories: 45,
    popularity: 96,
    pairing: 'Canopy Green Harvest Bowl',
    chefNotes: 'The spirulina gives a striking green color while adding beneficial minerals without compromising flavor.',
    prepProcess: 'Built in standard highball glass over hand-carved block ice. Finished with a spritz of fresh rosemary oil.',
    nutrition: { carbs: '8g', protein: '1g', fat: '0g', fiber: '0g' },
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Aria H.', rating: 5, comment: 'So refreshing. The green hue is breathtaking!' }
    ]
  },
  {
    id: 's2',
    category: 'signature',
    name: 'Autumn Wood-Smoke Negroni',
    price: '$14.00',
    description: 'Cedarwood-smoked gin, campari, sweet vermouth, served under a glass dome filled with applewood smoke.',
    ingredients: ['House Cedarwood Gin', 'Campari', 'Carpano Antica Formula', 'Applewood Smoke'],
    calories: 160,
    popularity: 99,
    pairing: 'Forest Truffle Focaccia',
    chefNotes: 'Served smoking at the table to invoke autumn campfire memories.',
    prepProcess: 'Stirred over ice, strained into a rocks glass, cloched under real applewood smoke for 30 seconds.',
    nutrition: { carbs: '10g', protein: '0g', fat: '0g', fiber: '0g' },
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Marcus B.', rating: 5, comment: 'The presentation was pure magic. Rich smoky taste.' }
    ]
  },

  // MOCKTAILS
  {
    id: 'm1',
    category: 'mocktails',
    name: 'Morning Dew Cooler',
    price: '$9.00',
    description: 'Fresh cucumber water, pressed green apples, eucalyptus syrup, aloe juice, and club soda.',
    ingredients: ['Cucumber Juice', 'Green Apple', 'Eucalyptus Syrup', 'Aloe Vera Juice', 'Club Soda'],
    calories: 80,
    popularity: 94,
    pairing: 'Avocado Herb Club',
    chefNotes: 'Eucalyptus adds an incredibly crisp cooling sensation ideal for summer brunch.',
    prepProcess: 'Muddled cucumber, combined in shaker, double strained over ice, topped with soda.',
    nutrition: { carbs: '16g', protein: '0.5g', fat: '0g', fiber: '1g' },
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Sienna W.', rating: 5, comment: 'Clean, hydrating, and perfectly balanced sweetness.' }
    ]
  },

  // TEA
  {
    id: 't1',
    category: 'tea',
    name: 'Morning Dew Matcha',
    price: '$8.00',
    description: 'Ceremonial-grade Japanese matcha whisked with fresh spring water and topped with wild lavender cold foam.',
    ingredients: ['Uji Matcha', 'Spring Water', 'Lavender Buds', 'Oat Milk Foam', 'Agave'],
    calories: 90,
    popularity: 97,
    pairing: 'Wild Berry Forest Cheesecake',
    chefNotes: 'We import our matcha from Uji, Japan, and prepare it with traditional bamboo whisks.',
    prepProcess: 'Whisked in chawan at 80°C, poured over ice, layered with fresh floral lavender oat foam.',
    nutrition: { carbs: '10g', protein: '2g', fat: '2g', fiber: '1g' },
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Keiko S.', rating: 5, comment: 'Incredibly authentic matcha combined with gorgeous lavender aroma.' }
    ]
  },

  // DESSERTS
  {
    id: 'd1',
    category: 'desserts',
    name: 'Wild Berry Forest Cheesecake',
    price: '$11.50',
    description: 'Creamy cheesecake infused with wild elderflower, on a gluten-free walnut crust, topped with fresh blackberries, redcurrants, and sweet wood sorrel leaves.',
    ingredients: ['Cream Cheese', 'Walnuts', 'Elderflower Syrup', 'Blackberries', 'Redcurrants', 'Wood Sorrel'],
    calories: 340,
    popularity: 99,
    pairing: 'Morning Dew Matcha',
    chefNotes: 'The crust uses rich roasted walnuts instead of flour to provide an earthy, toasted flavor base.',
    prepProcess: 'Crust baked at 160°C, cream mixture poured and chilled for 6 hours, finished with glazed wild berries.',
    nutrition: { carbs: '28g', protein: '6g', fat: '22g', fiber: '3g' },
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Ethan V.', rating: 5, comment: 'Almost too beautiful to eat. Tastes heaven.' },
      { author: 'Lucy P.', rating: 5, comment: 'Creamy but not overly sweet. The wood sorrel adds a nice tang.' }
    ]
  },

  // PIZZA
  {
    id: 'p1',
    category: 'pizza',
    name: 'Autumn Harvest Pizza',
    price: '$18.50',
    description: 'Sourdough crust brushed with roasted garlic oil, topped with caramelized butternut squash, goat cheese, wild mushrooms, sage leaves, and a drizzle of organic honey.',
    ingredients: ['Sourdough', 'Butternut Squash', 'Goat Cheese', 'Wild Oyster Mushrooms', 'Fresh Sage', 'Raw Honey'],
    calories: 520,
    popularity: 95,
    pairing: 'Autumn Wood-Smoke Negroni',
    chefNotes: 'Our dough is fermented for 48 hours, creating a crispy crust that is light on the stomach.',
    prepProcess: 'Stretched by hand, baked in a 450°C stone oven for 90 seconds, topped with fresh honey immediately.',
    nutrition: { carbs: '64g', protein: '16g', fat: '18g', fiber: '4g' },
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Oliver R.', rating: 5, comment: 'Sweet honey, earthy sage, tangy goat cheese. Perfect combo!' }
    ]
  },

  // PASTA
  {
    id: 'pa1',
    category: 'pasta',
    name: 'Forest Truffle Tagliatelle',
    price: '$22.00',
    description: 'Fresh house-made egg noodles tossed in a creamy chanterelle and wild mushroom sauce, topped with shaved black summer truffles and micro-greens.',
    ingredients: ['Fresh Tagliatelle', 'Chanterelle Mushrooms', 'Shaved Black Truffle', 'Parmigiano-Reggiano', 'Truffle Oil'],
    calories: 620,
    popularity: 98,
    pairing: 'Autumn Wood-Smoke Negroni',
    chefNotes: 'We source our truffles weekly from local forest foragers to ensure max aroma.',
    prepProcess: 'Egg dough extruded daily. Mushrooms pan-seared with white wine, finished with real shaved truffle.',
    nutrition: { carbs: '55g', protein: '18g', fat: '26g', fiber: '3g' },
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Sophie T.', rating: 5, comment: 'Worth every single penny. Shaved truffle was generous.' }
    ]
  },

  // BOWLS
  {
    id: 'b1',
    category: 'bowls',
    name: 'Canopy Green Harvest Bowl',
    price: '$15.00',
    description: 'Massaged local kale, tri-color quinoa, roasted sweet potatoes, avocado, edamame, pickled garden radishes, toasted pumpkin seeds, and a creamy hemp seed dressing.',
    ingredients: ['Kale', 'Quinoa', 'Sweet Potato', 'Avocado', 'Edamame', 'Hemp Seed Dressing'],
    calories: 380,
    popularity: 90,
    pairing: 'Moss & Tonic',
    chefNotes: 'The hemp dressing is dairy-free but offers an incredibly rich nutty taste.',
    prepProcess: 'Kale massaged in lemon juice. Quinoa cooked in vegetable stock. Assembled in handmade stone bowls.',
    nutrition: { carbs: '32g', protein: '12g', fat: '16g', fiber: '9g' },
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Nathan G.', rating: 4, comment: 'Extremely healthy, satisfying, and doesn\'t make me feel sluggish.' }
    ]
  },

  // SANDWICHES
  {
    id: 'sa1',
    category: 'sandwiches',
    name: 'Avocado Herb Club',
    price: '$13.50',
    description: 'Slices of heirloom tomatoes, ripe avocado, arugula, micro-greens, basil-pine nut pesto, and fresh mozzarella on artisanal multigrain sourdough.',
    ingredients: ['Multigrain Sourdough', 'Avocado', 'Mozzarella', 'Heirloom Tomato', 'Pesto', 'Arugula'],
    calories: 420,
    popularity: 93,
    pairing: 'Morning Dew Cooler',
    chefNotes: 'Lightly toasted on cast iron to create a warm, melted mozzarella core.',
    prepProcess: 'Bread grilled, mozzarella melted, cold ingredients stacked inside, cut diagonally.',
    nutrition: { carbs: '38g', protein: '14g', fat: '19g', fiber: '6g' },
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Rachel P.', rating: 5, comment: 'The heirloom tomatoes are incredibly sweet.' }
    ]
  },

  // BAKERY
  {
    id: 'ba1',
    category: 'bakery',
    name: 'Pistachio Cardamom Bun',
    price: '$5.50',
    description: 'Laminated Swedish cardamom dough, braided and filled with sweet pistachio cream, topped with crushed green pistachios.',
    ingredients: ['Cardamom Dough', 'Pistachio Butter', 'Organic Sugar', 'Crushed Pistachios'],
    calories: 280,
    popularity: 97,
    pairing: 'Golden Hour Latte',
    chefNotes: 'Hand-ground green cardamom seeds are baked directly inside to add visual speckles and spicy aromatics.',
    prepProcess: 'Dough layered, filled, braided, proofed for 2 hours, baked at 180°C, and brushed with sugar syrup.',
    nutrition: { carbs: '32g', protein: '5g', fat: '14g', fiber: '2g' },
    image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Laura C.', rating: 5, comment: 'Warm, sticky, nutty. Absolutely perfect.' }
    ]
  },

  // BURGERS
  {
    id: 'bu1',
    category: 'burgers',
    name: 'Walnut Portobello Burger',
    price: '$16.50',
    description: 'Grilled balsamic-glazed portobello cap filled with roasted walnut-herb paste, served on a brioche bun with caramelized onions, swiss cheese, and watercress.',
    ingredients: ['Brioche Bun', 'Portobello Mushroom', 'Walnuts', 'Caramelized Onion', 'Swiss Cheese', 'Watercress'],
    calories: 490,
    popularity: 91,
    pairing: 'Autumn Wood-Smoke Negroni',
    chefNotes: 'The walnut-herb paste gives a rich savory crunch that replaces the traditional meat texture.',
    prepProcess: 'Portobello marinated in balsamic and grilled. Brioche bun toasted with butter. Onion caramelized slowly.',
    nutrition: { carbs: '44g', protein: '14g', fat: '20g', fiber: '5g' },
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Tyler H.', rating: 5, comment: 'I am a meat-lover but this mushroom burger blew me away.' }
    ]
  },

  // BREAKFAST
  {
    id: 'br1',
    category: 'breakfast',
    name: 'Botanical Eggs Benedict',
    price: '$15.50',
    description: 'Poached free-range eggs on house-made savory herb waffles, topped with lemon-tarragon hollandaise and edible pansies.',
    ingredients: ['Free-range Eggs', 'Savory Herb Waffles', 'Lemon', 'Tarragon', 'Hollandaise', 'Edible Flowers'],
    calories: 460,
    popularity: 95,
    pairing: 'Golden Hour Latte',
    chefNotes: 'Tarragon is the secret in the hollandaise, adding a subtle licorice-like freshness.',
    prepProcess: 'Eggs poached to soft-runny centers, placed on waffle base, blanketed in tarragon hollandaise.',
    nutrition: { carbs: '26g', protein: '16g', fat: '28g', fiber: '1g' },
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Liam K.', rating: 5, comment: 'The tarragon flavor in the sauce is outstanding. Gorgeous waffle base!' }
    ]
  },

  // ICE CREAM
  {
    id: 'ic1',
    category: 'icecream',
    name: 'Roasted Pistachio Honeycomb',
    price: '$6.00',
    description: 'A scoop of creamy organic dairy ice cream spun with slow-roasted Sicilian pistachios and chunks of crunchy wild honeycomb.',
    ingredients: ['Organic Milk/Cream', 'Sicilian Pistachios', 'Wild Honeycomb', 'Sea Salt'],
    calories: 210,
    popularity: 96,
    pairing: 'Blossom Jasmine',
    chefNotes: 'We source the honeycomb directly from local rooftop beekeepers.',
    prepProcess: 'Pistachios roasted in-house, folded into cream custard base before freezing. Honeycomb chunks added manually.',
    nutrition: { carbs: '22g', protein: '4g', fat: '11g', fiber: '1g' },
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=600&auto=format&fit=crop',
    reviews: [
      { author: 'Emma L.', rating: 5, comment: 'Literal crunch of honeycomb makes it incredibly satisfying.' }
    ]
  }
];
