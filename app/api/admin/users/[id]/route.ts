import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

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

    await prisma.user.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Użytkownik usunięty pomyślnie' });
  } catch (error) {
    console.error('User deletion error:', error);
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas usuwania użytkownika' },
      { status: 500 }
    );
  }
}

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

    const { role } = await req.json();

    const user = await prisma.user.update({
      where: { id: params.id },
      data: { role },
    });

    return NextResponse.json({
      message: 'Rola użytkownika zaktualizowana pomyślnie',
      user,
    });
  } catch (error) {
    console.error('User update error:', error);
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas aktualizacji użytkownika' },
      { status: 500 }
    );
  }
}

