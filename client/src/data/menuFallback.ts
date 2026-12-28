import type { MenuItem } from '../types';

export interface GroupedMenuItem extends MenuItem {
  group?: string;
}

let n = 0;
const mk = (
  category: string,
  group: string,
  name: string,
  description: string,
  price: number
): GroupedMenuItem => ({
  id: `fp-${++n}`,
  category,
  group,
  name,
  description,
  price
});

export const menuFallback: GroupedMenuItem[] = [
  // ----- DRINKS: Soft Drinks -----
  mk('Drinks', 'Soft Drinks', 'All Sodas', 'Assorted sodas — bottle', 2000),
  mk('Drinks', 'Soft Drinks', 'Small Water', 'Bottle', 1500),
  mk('Drinks', 'Soft Drinks', 'Big Water', 'Bottle', 3000),
  mk('Drinks', 'Soft Drinks', 'Predator', 'Energy drink — bottle', 2500),
  mk('Drinks', 'Soft Drinks', 'RockBoom', 'Energy drink — bottle', 2500),
  mk('Drinks', 'Soft Drinks', 'Sting', 'Energy drink — bottle', 2500),
  mk('Drinks', 'Soft Drinks', 'Red Bull', 'Can', 10000),
  mk('Drinks', 'Soft Drinks', 'Bavaria', 'Can', 8000),
  mk('Drinks', 'Soft Drinks', 'Minute Maid Big', 'Bottle', 6000),
  mk('Drinks', 'Soft Drinks', 'Minute Maid Small', 'Bottle', 3000),

  // ----- DRINKS: Juices -----
  mk('Drinks', 'Juices', 'Pineapple Juice', 'Freshly prepared', 4000),
  mk('Drinks', 'Juices', 'Watermelon Juice', 'Freshly prepared', 4000),
  mk('Drinks', 'Juices', 'Mango Juice', 'Freshly prepared', 4000),
  mk('Drinks', 'Juices', 'Passion Juice', 'Freshly prepared', 4000),
  mk('Drinks', 'Juices', 'Cocktail Juice', 'House blend', 5000),
  mk('Drinks', 'Juices', 'Avocado Juice', 'Freshly prepared', 4000),

  // ----- DRINKS: Hot Drinks -----
  mk('Drinks', 'Hot Drinks', 'Black Tea', 'Cup', 2000),
  mk('Drinks', 'Hot Drinks', 'Coffee', 'Cup', 2000),
  mk('Drinks', 'Hot Drinks', 'African Tea', 'Cup', 3000),
  mk('Drinks', 'Hot Drinks', 'Dawa Tea', 'Cup', 5000),

  // ----- DRINKS: Beers -----
  mk('Drinks', 'Beers', 'Tusker Lite', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Tusker Lager', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Tusker Cider', 'Bottle', 5000),
  mk('Drinks', 'Beers', 'Tusker Malt', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Bell', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Guinness Smooth', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Guinness', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Smirnoff Ice', 'Bottle', 5000),
  mk('Drinks', 'Beers', 'Pilsner', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Club', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Nile Special', 'Bottle', 4000),
  mk('Drinks', 'Beers', 'Heineken', 'Bottle', 10000),

  // ----- DRINKS: Wines -----
  mk('Drinks', 'Wines', 'Four Cousins 750ml', 'Bottle', 50000),
  mk('Drinks', 'Wines', 'Four Cousins 1.5Ltr', 'Bottle', 75000),
  mk('Drinks', 'Wines', 'House Wine', 'Glass', 8000),

  // ----- DRINKS: Rum -----
  mk('Drinks', 'Rum', 'Captain Morgan Gold 200ml', 'Bottle', 12000),
  mk('Drinks', 'Rum', 'Captain Morgan Gold 750ml', 'Bottle', 40000),
  mk('Drinks', 'Rum', 'V&A 200ml', 'Bottle', 12000),
  mk('Drinks', 'Rum', 'V&A 750ml', 'Bottle', 40000),

  // ----- DRINKS: Vodkas -----
  mk('Drinks', 'Vodkas', 'Smirnoff 200ml', 'Bottle', 12000),
  mk('Drinks', 'Vodkas', 'Smirnoff 350ml', 'Bottle', 24000),
  mk('Drinks', 'Vodkas', 'Smirnoff 750ml', 'Bottle', 45000),
  mk('Drinks', 'Vodkas', 'Absolute Vodka 1Ltr', 'Bottle', 120000),

  // ----- DRINKS: Whiskeys -----
  mk('Drinks', 'Whiskeys', 'Bond 7 200ml', 'Bottle — tot available', 12000),
  mk('Drinks', 'Whiskeys', 'Bond 7 750ml', 'Bottle', 40000),
  mk('Drinks', 'Whiskeys', 'Black & White 375ml', 'Bottle', 30000),
  mk('Drinks', 'Whiskeys', 'Black & White 750ml', 'Bottle', 50000),
  mk('Drinks', 'Whiskeys', 'VAT 69 375ml', 'Bottle', 35000),
  mk('Drinks', 'Whiskeys', 'VAT 69 750ml', 'Bottle', 55000),
  mk('Drinks', 'Whiskeys', 'Red Label 750ml', 'Bottle', 75000),
  mk('Drinks', 'Whiskeys', 'Black Label 750ml', 'Bottle', 150000),
  mk('Drinks', 'Whiskeys', 'Jameson 750ml', 'Bottle', 130000),
  mk('Drinks', 'Whiskeys', 'Jack Daniels 1Ltr', 'Bottle', 150000),
  mk('Drinks', 'Whiskeys', 'Singleton 12yrs 750ml', 'Bottle', 200000),

  // ----- DRINKS: Gins -----
  mk('Drinks', 'Gins', 'Uganda Waragi 200ml', 'Bottle', 12000),
  mk('Drinks', 'Gins', 'Uganda Waragi 375ml', 'Bottle', 20000),
  mk('Drinks', 'Gins', 'Uganda Waragi 750ml', 'Bottle — tot available', 40000),
  mk('Drinks', 'Gins', 'Lemon & Ginger 750ml', 'Bottle — tot available', 45000),
  mk('Drinks', 'Gins', 'Gilbeys 200ml', 'Bottle', 15000),
  mk('Drinks', 'Gins', 'Gilbeys 350ml', 'Bottle', 23000),
  mk('Drinks', 'Gins', 'Gilbeys 750ml', 'Bottle — tot available', 45000),

  // ----- LUNCH / MAIN DISHES -----
  mk('Lunch', 'Main Dishes', 'Chicken Chips', 'Served with chips', 15000),
  mk('Lunch', 'Main Dishes', 'Chicken Stew', 'Served with rice or chips', 15000),
  mk('Lunch', 'Main Dishes', 'Goat Muchomo', 'Grilled goat — served with rice or chips', 16000),
  mk('Lunch', 'Main Dishes', 'Goat Stew', 'Served with rice or chips', 16000),
  mk('Lunch', 'Main Dishes', 'Pan Fried Goat', 'Served with rice or chips', 16000),
  mk('Lunch', 'Main Dishes', 'Beef Stew', 'Served with rice or chips', 13000),
  mk('Lunch', 'Main Dishes', 'Grilled Pork', 'Served with rice or chips', 15000),
  mk('Lunch', 'Main Dishes', 'Whole Fish', 'Served with rice or chips', 20000),
  mk('Lunch', 'Main Dishes', 'Grilled Chicken Breast', 'Served with rice or chips', 18000),
  mk('Lunch', 'Main Dishes', 'Meat Platter', 'Assorted grilled meats', 45000),
  mk('Lunch', 'Main Dishes', 'Whole Chicken', 'Served with rice or chips', 40000),
  mk('Lunch', 'Main Dishes', 'Goat Roast 1kg', 'Served with rice or chips', 30000),

  // ----- SOUPS -----
  mk('Lunch', 'Soups', 'Tomato Soup', 'Bowl', 8000),
  mk('Lunch', 'Soups', 'Chicken Soup', 'Bowl', 10000),

  // ----- SNACKS / BITES -----
  mk('Lunch', 'Snacks / Bites', 'Chips', 'Plate', 5000),
  mk('Lunch', 'Snacks / Bites', 'Rice', 'Plate', 6000),
  mk('Lunch', 'Snacks / Bites', 'Sausage Chips', 'Served with chips', 8000),
  mk('Lunch', 'Snacks / Bites', 'Chips Masala', 'Spiced chips', 7000),
  mk('Lunch', 'Snacks / Bites', 'Chicken Wings', 'Plate', 13000),
  mk('Lunch', 'Snacks / Bites', 'Chicken Drumsticks', 'Plate', 13000),
  mk('Lunch', 'Snacks / Bites', 'Chapati', 'One piece', 2000),
  mk('Lunch', 'Snacks / Bites', 'Boiled Eggs Pair', 'Pair', 2000),
  mk('Lunch', 'Snacks / Bites', 'Beef Samosa Pair', 'Pair', 4000)
];