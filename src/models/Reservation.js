import mongoose from 'mongoose';

const ReservationSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  guests: { type: Number, required: true },
  occasion: { type: String },
  seatingPreference: { type: String },
  status: { type: String, default: 'Confirmed' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Reservation || mongoose.model('Reservation', ReservationSchema);
