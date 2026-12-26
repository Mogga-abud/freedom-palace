import type { MenuItem } from '../types';

let n = 0;
const mk = (category: string, name: string, description: string, price: number): MenuItem => ({
  id: `fp-${++n}`,
  category,
  name,
  description,
  price
});

export const menuFallback: MenuItem[] = [
  // ----- DRINKS: Soft Drinks -----
  mk('Drinks', 'All Sodas', 'Assorted sodas — bottle', 2000),
  mk('Drinks', 'Small Water', 'Bottle', 1500),
  mk('Drinks', 'Big Water', 'Bottle', 3000),
  mk('Drinks', 'Predator', 'Energy drink — bottle', 2500),
  mk('Drinks', 'RockBoom', 'Energy drink — bottle', 2500),
  mk('Drinks', 'Sting', 'Energy drink — bottle', 2500),
  mk('Drinks', 'Red Bull', 'Can', 10000),
  mk('Drinks', 'Bavaria', 'Can', 8000),
  mk('Drinks', 'Minute Maid Big', 'Bottle', 6000),
  mk('Drinks', 'Minute Maid Small', 'Bottle', 3000),

  // ----- DRINKS: Juices -----
  mk('Drinks', 'Pineapple Juice', 'Freshly prepared', 4000),
  mk('Drinks', 'Watermelon Juice', 'Freshly prepared', 4000),
  mk('Drinks', 'Mango Juice', 'Freshly prepared', 4000),
  mk('Drinks', 'Passion Juice', 'Freshly prepared', 4000),
  mk('Drinks', 'Cocktail Juice', 'House blend', 5000),
  mk('Drinks', 'Avocado Juice', 'Freshly prepared', 4000),

  // ----- DRINKS: Hot Drinks -----
  mk('Drinks', 'Black Tea', 'Cup', 2000),
  mk('Drinks', 'Coffee', 'Cup', 2000),
  mk('Drinks', 'African Tea', 'Cup', 3000),
  mk('Drinks', 'Dawa Tea', 'Cup', 5000),

  // ----- DRINKS: Beers -----
  mk('Drinks', 'Tusker Lite', 'Bottle', 4000),
  mk('Drinks', 'Tusker Lager', 'Bottle', 4000),
  mk('Drinks', 'Tusker Cider', 'Bottle', 5000),
  mk('Drinks', 'Tusker Malt', 'Bottle', 4000),
  mk('Drinks', 'Bell', 'Bottle', 4000),
  mk('Drinks', 'Guinness Smooth', 'Bottle', 4000),
  mk('Drinks', 'Guinness', 'Bottle', 4000),
  mk('Drinks', 'Smirnoff Ice', 'Bottle', 5000),
  mk('Drinks', 'Pilsner', 'Bottle', 4000),
  mk('Drinks', 'Club', 'Bottle', 4000),
  mk('Drinks', 'Nile Special', 'Bottle', 4000),
  mk('Drinks', 'Heineken', 'Bottle', 10000),

  // ----- DRINKS: Wines -----
  mk('Drinks', 'Four Cousins 750ml', 'Bottle', 50000),
  mk('Drinks', 'Four Cousins 1.5Ltr', 'Bottle', 75000),
  mk('Drinks', 'House Wine', 'Glass', 8000),

  // ----- DRINKS: Rum -----
  mk('Drinks', 'Captain Morgan Gold 200ml', 'Bottle', 12000),
  mk('Drinks', 'Captain Morgan Gold 750ml', 'Bottle', 40000),
  mk('Drinks', 'V&A 200ml', 'Bottle', 12000),
  mk('Drinks', 'V&A 750ml', 'Bottle', 40000),

  // ----- DRINKS: Vodkas -----
  mk('Drinks', 'Smirnoff 200ml', 'Bottle', 12000),
  mk('Drinks', 'Smirnoff 350ml', 'Bottle', 24000),
  mk('Drinks', 'Smirnoff 750ml', 'Bottle', 45000),
  mk('Drinks', 'Absolute Vodka 1Ltr', 'Bottle', 120000),

  // ----- DRINKS: Whiskeys -----
  mk('Drinks', 'Bond 7 200ml', 'Bottle — tot available', 12000),
  mk('Drinks', 'Bond 7 750ml', 'Bottle', 40000),
  mk('Drinks', 'Black & White 375ml', 'Bottle', 30000),
  mk('Drinks', 'Black & White 750ml', 'Bottle', 50000),
  mk('Drinks', 'VAT 69 375ml', 'Bottle', 35000),
  mk('Drinks', 'VAT 69 750ml', 'Bottle', 55000),
  mk('Drinks', 'Red Label 750ml', 'Bottle', 75000),
  mk('Drinks', 'Black Label 750ml', 'Bottle', 150000),
  mk('Drinks', 'Jameson 750ml', 'Bottle', 130000),
  mk('Drinks', 'Jack Daniels 1Ltr', 'Bottle', 150000),
  mk('Drinks', 'Singleton 12yrs 750ml', 'Bottle', 200000),

  // ----- DRINKS: Gins -----
  mk('Drinks', 'Uganda Waragi 200ml', 'Bottle', 12000),
  mk('Drinks', 'Uganda Waragi 375ml', 'Bottle', 20000),
  mk('Drinks', 'Uganda Waragi 750ml', 'Bottle — tot available', 40000),
  mk('Drinks', 'Lemon & Ginger 750ml', 'Bottle — tot available', 45000),
  mk('Drinks', 'Gilbeys 200ml', 'Bottle', 15000),
  mk('Drinks', 'Gilbeys 350ml', 'Bottle', 23000),
  mk('Drinks', 'Gilbeys 750ml', 'Bottle — tot available', 45000),

  // ----- MAIN DISHES -----
  mk('Lunch', 'Chicken Chips', 'Served with chips', 15000),
  mk('Lunch', 'Chicken Stew', 'Served with rice or chips', 15000),
  mk('Lunch', 'Goat Muchomo', 'Grilled goat — served with rice or chips', 16000),
  mk('Lunch', 'Goat Stew', 'Served with rice or chips', 16000),
  mk('Lunch', 'Pan Fried Goat', 'Served with rice or chips', 16000),
  mk('Lunch', 'Beef Stew', 'Served with rice or chips', 13000),
  mk('Lunch', 'Grilled Pork', 'Served with rice or chips', 15000),
  mk('Lunch', 'Whole Fish', 'Served with rice or chips', 20000),
  mk('Lunch', 'Grilled Chicken Breast', 'Served with rice or chips', 18000),
  mk('Lunch', 'Meat Platter', 'Assorted grilled meats', 45000),
  mk('Lunch', 'Whole Chicken', 'Served with rice or chips', 40000),
  mk('Lunch', 'Goat Roast 1kg', 'Served with rice or chips', 30000),

  // ----- SOUPS -----
  mk('Lunch', 'Tomato Soup', 'Bowl', 8000),
  mk('Lunch', 'Chicken Soup', 'Bowl', 10000),

  // ----- SNACKS / BITES -----
  mk('Lunch', 'Chips', 'Plate', 5000),
  mk('Lunch', 'Rice', 'Plate', 6000),
  mk('Lunch', 'Sausage Chips', 'Served with chips', 8000),
  mk('Lunch', 'Chips Masala', 'Spiced chips', 7000),
  mk('Lunch', 'Chicken Wings', 'Plate', 13000),
  mk('Lunch', 'Chicken Drumsticks', 'Plate', 13000),
  mk('Lunch', 'Chapati', 'One piece', 2000),
  mk('Lunch', 'Boiled Eggs Pair', 'Pair', 2000),
  mk('Lunch', 'Beef Samosa Pair', 'Pair', 4000)
];