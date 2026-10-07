const mongoose = require('mongoose');

const DishSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String },
  isVegetarian: { type: Boolean, default: true },
  isBestSeller: { type: Boolean, default: false },
  rating: { type: Number, default: 0 },
});

const Dish = mongoose.models.Dish || mongoose.model('Dish', DishSchema);

const indianDishes = [
  {
    name: 'Shahi Paneer',
    description: 'Creamy and rich paneer cooked in a luxurious cashew and tomato gravy.',
    price: 350,
    category: 'Main Course',
    image: '/images/dishes/shahi-paneer.jpg',
    isVegetarian: true,
    isBestSeller: true,
    rating: 4.8
  },
  {
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils simmered with butter and cream for 24 hours.',
    price: 280,
    category: 'Main Course',
    image: '/images/dishes/dal-makhani.jpg',
    isVegetarian: true,
    isBestSeller: false,
    rating: 4.7
  },
  {
    name: 'Malai Kofta',
    description: 'Potato and paneer dumplings deep-fried and served in a creamy cashew curry.',
    price: 320,
    category: 'Main Course',
    image: '/images/dishes/malai-kofta.jpg',
    isVegetarian: true,
    isBestSeller: false,
    rating: 4.6
  },
  {
    name: 'Garlic Naan',
    description: 'Traditional flatbread baked in a tandoor oven and brushed with garlic butter.',
    price: 60,
    category: 'Breads',
    image: '/images/dishes/garlic-naan.jpg',
    isVegetarian: true,
    isBestSeller: true,
    rating: 4.8
  },
  {
    name: 'Gulab Jamun',
    description: 'Soft milk dumplings soaked in a warm, fragrant rose and cardamom syrup.',
    price: 120,
    category: 'Desserts',
    image: '/images/dishes/gulab-jamun.jpg',
    isVegetarian: true,
    isBestSeller: true,
    rating: 4.9
  },
  {
    name: 'Mango Lassi',
    description: 'Refreshing yogurt drink blended with sweet Alphonso mangoes.',
    price: 150,
    category: 'Beverages',
    image: '/images/dishes/mango-lassi.jpg',
    isVegetarian: true,
    isBestSeller: false,
    rating: 4.7
  },
  {
    name: 'Palak Paneer',
    description: 'Fresh cottage cheese cubes in a thick paste made from puréed spinach, ginger and garlic.',
    price: 330,
    category: 'Main Course',
    image: '/images/dishes/palak-paneer.jpg',
    isVegetarian: true,
    isBestSeller: true,
    rating: 4.8
  },
  {
    name: 'Vegetable Biryani',
    description: 'Aromatic basmati rice cooked with mixed vegetables, saffron, and rich spices.',
    price: 300,
    category: 'Main Course',
    image: '/images/dishes/veg-biryani.jpg',
    isVegetarian: true,
    isBestSeller: true,
    rating: 4.7
  }
];

async function updateDishes() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB');
    await Dish.deleteMany({});
    console.log('Cleared old dishes');
    await Dish.insertMany(indianDishes);
    console.log('Inserted purely vegetarian Indian dishes!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

updateDishes();
