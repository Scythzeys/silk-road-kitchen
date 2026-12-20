import { Category, MenuItem } from '@/models/menu-item';

// categories in the order they are shown on the Menu screen
export const CATEGORIES: Category[] = ['Main dishes', 'Soups', 'Salads', 'Bakery', 'Drinks', 'Desserts'];

// tile colour behind the dish "photo", one per category
export const CATEGORY_COLORS: Record<Category, string> = {
  'Main dishes': '#FBE3C8',
  Soups: '#F6D9CF',
  Salads: '#DDEFD6',
  Bakery: '#F3E6C9',
  Drinks: '#D7E9F3',
  Desserts: '#F3DCEB',
};

// fake data until we have a server
export const MENU: MenuItem[] = [
  new MenuItem('plov', 'Tashkent plov', 'Main dishes', 65000, 60, '🍚',
    'Our signature dish: rice cooked in a kazan with lamb, yellow and red carrots, chickpeas, raisins and a whole head of garlic. Serves one. Takes an hour to cook — pre-order it!'),
  new MenuItem('lagman', 'Lagman', 'Main dishes', 45000, 25, '🍜',
    'Hand-pulled noodles with beef, peppers, tomatoes and garlic in a rich sauce.'),
  new MenuItem('shashlik', 'Lamb shashlik', 'Main dishes', 38000, 20, '🍢',
    'Two skewers of lamb grilled over charcoal, with raw onion and fresh herbs.'),
  new MenuItem('manti', 'Manti', 'Main dishes', 42000, 40, '🥟',
    'Five large steamed dumplings with minced lamb and onion, served with sour cream.'),
  new MenuItem('dimlama', 'Dimlama', 'Main dishes', 55000, 50, '🥘',
    'Lamb slowly stewed with potatoes, cabbage, carrots, peppers and tomatoes in their own juice.'),
  new MenuItem('kazan-kabob', 'Kazan kabob', 'Main dishes', 70000, 45, '🍖',
    'Lamb ribs and potatoes fried in a kazan until golden, with onion and herbs.'),
  new MenuItem('shurpa', 'Shurpa', 'Soups', 35000, 15, '🍲',
    'Clear lamb soup with big pieces of potato, carrot and pepper.'),
  new MenuItem('mastava', 'Mastava', 'Soups', 30000, 15, '🥣',
    'Thick rice soup with beef and vegetables, served with katyk (yoghurt).'),
  new MenuItem('achichuk', 'Achichuk', 'Salads', 25000, 10, '🍅',
    'Fresh salad of thinly sliced tomatoes and onions with basil — the classic side for plov.'),
  new MenuItem('olivier', 'Olivier', 'Salads', 30000, 10, '🥗',
    'Potato salad with chicken, egg, pickles, green peas and mayonnaise.'),
  new MenuItem('tashkent-salad', 'Tashkent salad', 'Salads', 35000, 10, '🥙',
    'Green radish, boiled beef, fried onion and egg.'),
  new MenuItem('samsa', 'Tandir samsa', 'Bakery', 15000, 30, '🥐',
    'Flaky pastry with lamb and onion, baked on the wall of the tandir oven.'),
  new MenuItem('non', 'Tandir non', 'Bakery', 8000, 5, '🫓',
    'Round Uzbek bread, fresh from the tandir.'),
  new MenuItem('green-tea', 'Green tea (pot)', 'Drinks', 12000, 3, '🍵',
    'A pot of green tea for the whole table.'),
  new MenuItem('compote', 'Compote (1 l)', 'Drinks', 15000, 2, '🍹',
    'Home-made fruit compote, served cold.'),
  new MenuItem('ayran', 'Ayran', 'Drinks', 10000, 2, '🥛',
    'Cold salted yoghurt drink.'),
  new MenuItem('chak-chak', 'Chak-chak', 'Desserts', 20000, 5, '🍯',
    'Fried dough pieces with honey.'),
  new MenuItem('halva', 'Halva', 'Desserts', 18000, 5, '🍬',
    'Sweet sesame and sunflower halva with tea.'),
];

export function findMenuItem(id: string): MenuItem | undefined {
  return MENU.find((item) => item.id === id);
}

// the menu split into sections, for the SectionList on the Menu screen
export function menuByCategory(): { title: Category; data: MenuItem[] }[] {
  return CATEGORIES.map((category) => ({
    title: category,
    data: MENU.filter((item) => item.category === category),
  }));
}
