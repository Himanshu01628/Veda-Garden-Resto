import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Dish from '@/models/Dish';

export async function GET() {
  try {
    await dbConnect();
    const dishes = await Dish.find({});
    return NextResponse.json({ success: true, data: dishes });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const dish = await Dish.create(body);
    return NextResponse.json({ success: true, data: dish }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
