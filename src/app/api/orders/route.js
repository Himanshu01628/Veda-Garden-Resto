import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Order from '@/models/Order';
import { getSession } from '@/lib/auth';

export async function POST(req) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const body = await req.json();
    
    // Override customer email with session email for security
    body.customerEmail = session.email;
    
    const order = await Order.create(body);
    return NextResponse.json({ success: true, data: order }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function GET(req) {
  try {
    const session = await getSession();
    
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const requestedEmail = searchParams.get('email');
    
    // Basic protection: users can only fetch their own orders unless they are an admin
    // To fully check admin, we'd query User.findById(session.userId)
    if (!session || (session.email !== requestedEmail && requestedEmail)) {
       // Allow proceeding if checking their own. If not, return unauthorized.
       // However, we still need to allow admin in Phase 3. For now, strictly enforce own email.
       return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    
    let query = {};
    if (requestedEmail) {
      query.customerEmail = requestedEmail;
    } else if (session) {
      query.customerEmail = session.email;
    }
    
    const orders = await Order.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: orders });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
