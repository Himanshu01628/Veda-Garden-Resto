import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  items: [
    {
      dish: { type: mongoose.Schema.Types.ObjectId, ref: 'Dish' },
      name: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
    }
  ],
  totalAmount: { type: Number, required: true },
  status: { type: String, default: 'Pending', enum: ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'] },
  deliveryAddress: { type: String, required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
