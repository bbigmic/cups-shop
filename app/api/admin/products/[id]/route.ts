import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(1, 'Nazwa jest wymagana'),
  description: z.string().min(1, 'Opis jest wymagany'),
  price: z.number().positive('Cena musi być większa od 0'),
  image: z.string().url('Nieprawidłowy URL obrazu'),
  stock: z.number().int().min(0, 'Ilość nie może być ujemna'),
});

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Brak autoryzacji' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const data = productSchema.parse(body);

    const product = await prisma.product.update({
      where: { id: params.id },
      data,
    });

    return NextResponse.json({
      message: 'Produkt zaktualizowany pomyślnie',
      product,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Product update error:', error);
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas aktualizacji produktu' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Brak autoryzacji' },
        { status: 403 }
      );
    }

    await prisma.product.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Produkt usunięty pomyślnie' });
  } catch (error) {
    console.error('Product deletion error:', error);
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas usuwania produktu' },
      { status: 500 }
    );
  }
}

