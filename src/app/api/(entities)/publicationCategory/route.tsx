import prisma from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const categories = await prisma.publicationCategory.findMany();
    const safeCategories = categories.map(category => ({
      ...category,
      id: category.id.toString(), 
    }));

    return NextResponse.json(safeCategories);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

