import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req) {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { amount } = await req.json();
    const parsedAmount = parseFloat(amount);

    if (isNaN(parsedAmount) || parsedAmount <= 0 || parsedAmount > 10000) {
      return NextResponse.json({ success: false, error: 'Invalid amount' }, { status: 400 });
    }

    await dbConnect();
    
    const user = await User.findById(session.userId);
    if (!user) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    user.walletBalance = (user.walletBalance || 0) + parsedAmount;
    await user.save();

    return NextResponse.json({ 
      success: true, 
      message: 'Funds added successfully',
      newBalance: user.walletBalance 
    });
  } catch (error) {
    console.error('Wallet Add Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to add funds' }, { status: 500 });
  }
}
