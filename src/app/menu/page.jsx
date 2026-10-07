import dbConnect from '@/lib/mongodb';
import Dish from '@/models/Dish';
import { getSession } from '@/lib/auth';
import MenuClient from './MenuClient';

// Fallback data if DB is empty
const fallbackDishes = [
  {
    _id: '100000000000000000000001',
    name: 'Paneer Tikka Masala',
    description: 'Char-grilled cottage cheese in a rich tomato and cashew gravy.',
    price: 18.99,
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isBestSeller: true,
  },
  {
    _id: '100000000000000000000002',
    name: 'Avocado Tartare',
    description: 'Fresh avocado with lime, coriander, and crispy plantain chips.',
    price: 14.99,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isBestSeller: false,
  },
  {
    _id: '100000000000000000000003',
    name: 'Truffle Mushroom Risotto',
    description: 'Creamy Arborio rice with wild mushrooms and truffle oil.',
    price: 22.99,
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isBestSeller: true,
  },
  {
    _id: '100000000000000000000004',
    name: 'Saffron Pistachio Kulfi',
    description: 'Traditional Indian ice cream infused with saffron and pistachios.',
    price: 9.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isBestSeller: false,
  }
];

export const revalidate = 0; // Disable caching to always show latest from DB

export default async function Menu() {
  await dbConnect();
  let dishes = await Dish.find({}).lean();

  // Serialize ObjectIds for Client Components
  dishes = dishes.map(dish => ({
    ...dish,
    _id: dish._id.toString(),
  }));

  if (dishes.length === 0) {
    dishes = fallbackDishes;
  }

  // Check Auth for Login Bonus
  const session = await getSession();
  const isLoggedIn = !!session;

  if (isLoggedIn) {
    dishes = dishes.map(dish => ({
      ...dish,
      originalPrice: dish.price,
      price: dish.price * 0.9 // 10% discount
    }));
  }

  return <MenuClient dishes={dishes} isLoggedIn={isLoggedIn} />;
}
