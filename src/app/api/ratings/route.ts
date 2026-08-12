import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Você precisa estar logado para enviar uma avaliação.' }, { status: 401 });
    }

    const { toolId, phaseName, ratingStars, comment } = await req.json();

    if (!toolId || !phaseName || !ratingStars || ratingStars < 1 || ratingStars > 5) {
      return NextResponse.json({ error: 'Dados de avaliação inválidos.' }, { status: 400 });
    }

    const userId = (session.user as any).id;

    const newRating = await prisma.phaseRating.create({
      data: {
        toolId,
        userId,
        phaseName,
        ratingStars: Number(ratingStars),
        comment: comment || null,
      },
    });

    return NextResponse.json(newRating, { status: 201 });
  } catch (error: any) {
    console.error('Erro ao registrar avaliação:', error);
    return NextResponse.json({ error: 'Erro ao registrar sua nota.' }, { status: 500 });
  }
}
