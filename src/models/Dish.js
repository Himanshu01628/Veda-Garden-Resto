import mongoose from 'mongoose';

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

export default mongoose.models.Dish || mongoose.model('Dish', DishSchema);
